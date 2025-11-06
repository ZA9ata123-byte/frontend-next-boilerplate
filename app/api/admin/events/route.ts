// app/api/admin/events/route.ts
export const runtime = "nodejs"; // مهم مع Turbopack

function sleep(ms: number) { return new Promise(r => setTimeout(r, ms)); }

export async function GET() {
  const stream = new ReadableStream({
    async start(controller) {
      const enc = new TextEncoder();

      // مثال بسيط: يبعت حدث وهمي كل 3 ثواني (بدّلها لاحقًا بربط مع Laravel)
      for (let i = 0; i < 1000; i++) {
        const ev = {
          id: Math.floor(Math.random() * 90000) + 10000,
          name: "طلبية جديدة",
          total: Math.floor(100 + Math.random() * 900),
          at: new Date().toISOString(),
        };
        controller.enqueue(enc.encode(`data: ${JSON.stringify(ev)}\n\n`));
        await sleep(3000);
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
