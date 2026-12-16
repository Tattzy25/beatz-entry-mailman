import { Bucket } from "@upstash/blob";

export default {
  async fetch(request, env) {
    const bucket = new Bucket({
      token: env.UPSTASH_BLOB_TOKEN
    });

    const methods = {
      async POST() {
        const body = await request.text();
        const { handle } = JSON.parse(body);

        const { url } = await bucket.put(`${handle}.json`, body, {
          contentType: "application/json"
        });

        return Response.json({ url });
      },

      async GET() {
        const key = new URL(request.url).pathname.slice(1);
        const file = await bucket.get(key);

        return new Response(file.body, {
          headers: { "Content-Type": "application/json" }
        });
      }
    };

    return methods[request.method]();
  }
};