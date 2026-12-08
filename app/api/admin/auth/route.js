export async function POST(request) {
  try {
    const { pin } = await request.json();
    const expectedPin = (process.env.ADMIN_PIN || '').trim();

    if (!expectedPin) {
      return Response.json(
        { authenticated: false, error: 'ADMIN_PIN is not configured on the server' },
        { status: 500 }
      );
    }

    if (typeof pin === 'string' && pin.trim() === expectedPin) {
      return Response.json({ authenticated: true });
    }

    return Response.json({ authenticated: false, error: 'Invalid PIN' }, { status: 401 });
  } catch {
    return Response.json({ authenticated: false, error: 'Invalid request' }, { status: 400 });
  }
}
