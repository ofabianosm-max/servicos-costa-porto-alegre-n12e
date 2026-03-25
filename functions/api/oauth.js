// Cloudflare Pages Function: OAuth proxy para Decap CMS + GitHub
// Este arquivo lida com /api/auth e /api/callback

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);

  // CORS headers
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  if (request.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  // GET /api/auth - redireciona para GitHub OAuth
  if (url.pathname === '/api/auth' || url.pathname.endsWith('/auth')) {
    const clientId = env.GITHUB_CLIENT_ID;

    if (!clientId) {
      return new Response(
        JSON.stringify({ error: 'GITHUB_CLIENT_ID não configurado' }),
        { status: 500, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
      );
    }

    // Determina a URL de callback correta
    const callbackUrl = `${url.origin}/api/callback`;

    const params = new URLSearchParams({
      client_id: clientId,
      scope: 'repo,user',
      redirect_uri: callbackUrl,
    });

    return Response.redirect(
      `https://github.com/login/oauth/authorize?${params}`,
      302
    );
  }

  // GET /api/callback - processa retorno do GitHub OAuth
  if (url.pathname === '/api/callback' || url.pathname.endsWith('/callback')) {
    const code = url.searchParams.get('code');

    if (!code) {
      return new Response(
        JSON.stringify({ error: 'Código OAuth não fornecido' }),
        { status: 400, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
      );
    }

    const clientId = env.GITHUB_CLIENT_ID;
    const clientSecret = env.GITHUB_CLIENT_SECRET;

    try {
      // Troca code por access_token
      const tokenResponse = await fetch(
        'https://github.com/login/oauth/access_token',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            client_id: clientId,
            client_secret: clientSecret,
            code,
          }),
        }
      );

      const data = await tokenResponse.json();
      const token = data.access_token;

      if (!token) {
        return new Response(
          JSON.stringify({ error: 'Falha ao obter token de acesso', details: data }),
          { status: 400, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
        );
      }

      // Retorna o token para o CMS via postMessage
      return new Response(
        `<!DOCTYPE html>
<html>
<head>
  <title>Autenticação GitHub</title>
</head>
<body>
  <p>Autenticando...</p>
  <script>
    window.opener.postMessage(
      'authorization:github:success:{"token":"${token}","provider":"github"}',
      '*'
    );
    window.close();
  </script>
</body>
</html>`,
        { headers: { 'Content-Type': 'text/html', ...corsHeaders } }
      );
    } catch (error) {
      return new Response(
        JSON.stringify({ error: 'Erro ao processar OAuth', details: error.message }),
        { status: 500, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
      );
    }
  }

  // Rota não encontrada
  return new Response('Not found', { status: 404 });
}
