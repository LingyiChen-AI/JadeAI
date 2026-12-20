import { NextRequest, NextResponse } from 'next/server';
import { resumeRepository } from '@/lib/db/repositories/resume.repository';
import { shareRepository } from '@/lib/db/repositories/share.repository';
import { hashPassword } from '@/lib/utils/share';
import { filterHiddenSections } from '@/lib/share/public-resume';
import { readJsonBody, RequestBodyError } from '@/lib/http/read-json-body';

// Note: no separate password length cap — the 8 KiB JSON body bound already
// keeps hashing cost trivial, and capping only verification (not creation)
// would let owners lock themselves out with very long passwords.
async function handleShare(token: string, password: string | null) {
  // 1. Try new resume_shares table first
  const share = await shareRepository.findByToken(token);
  if (share) {
    if (!share.isActive) {
      return NextResponse.json({ error: 'This share link has been disabled' }, { status: 403 });
    }

    if (share.password) {
      if (!password) {
        return NextResponse.json(
          { error: 'Password required', passwordRequired: true },
          { status: 401 }
        );
      }
      const hashedInput = await hashPassword(password);
      if (hashedInput !== share.password) {
        return NextResponse.json(
          { error: 'Invalid password', passwordRequired: true },
          { status: 401 }
        );
      }
    }

    await shareRepository.incrementViewCount(share.id);

    const resume = await resumeRepository.findById(share.resumeId);
    if (!resume) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    const { userId, sharePassword, ...publicResume } = resume;
    return NextResponse.json(filterHiddenSections(publicResume));
  }

  // 2. Fallback to legacy resumes.shareToken
  const resume = await resumeRepository.findByShareToken(token);
  if (!resume) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  if (!resume.isPublic) {
    return NextResponse.json({ error: 'This resume is not shared' }, { status: 403 });
  }

  if (resume.sharePassword) {
    if (!password) {
      return NextResponse.json(
        { error: 'Password required', passwordRequired: true },
        { status: 401 }
      );
    }
    const hashedInput = await hashPassword(password);
    if (hashedInput !== resume.sharePassword) {
      return NextResponse.json(
        { error: 'Invalid password', passwordRequired: true },
        { status: 401 }
      );
    }
  }

  await resumeRepository.incrementViewCount(resume.id);

  const { userId, sharePassword, ...publicResume } = resume;
  return NextResponse.json(filterHiddenSections(publicResume));
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await params;
    // GET is a no-password probe only. Passwords must go through POST: a
    // query string ends up in browser history, access logs, proxy logs and
    // APM traces.
    return await handleShare(token, null);
  } catch (error) {
    console.error('GET /api/share/[token] error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await params;
    const body = ((await readJsonBody(request, { maxBytes: 8 * 1024, allowEmpty: true })) ?? null) as {
      password?: unknown;
    } | null;
    const password = body && typeof body.password === 'string' ? body.password : null;
    return await handleShare(token, password);
  } catch (error) {
    if (error instanceof RequestBodyError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error('POST /api/share/[token] error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
