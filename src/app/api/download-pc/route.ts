import { NextRequest, NextResponse } from 'next/server';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export async function GET(request: NextRequest) {
  const format = request.nextUrl.searchParams.get('format') === 'bat' ? 'bat' : 'html';
  const fileName = format === 'bat' ? 'Anis-AlMihrab-PC.bat' : 'Anis-AlMihrab-PC.html';
  const contentType =
    format === 'bat' ? 'application/x-msdos-program; charset=utf-8' : 'text/html; charset=utf-8';

  try {
    const filePath = path.join(process.cwd(), 'public', fileName);
    const content = await readFile(filePath, 'utf-8');

    return new NextResponse(content, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Disposition': `attachment; filename="${fileName}"`,
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch {
    const fallbackUrl = `https://github.com/awwad203040/Anis-Al-Mihrab/raw/main/public/${fileName}`;
    return NextResponse.redirect(fallbackUrl, { status: 307 });
  }
}
