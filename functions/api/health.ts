export const onRequestGet: PagesFunction = async () => {
  return Response.json(
    {
      ok: true,
      service: "santoahorro-landing",
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
};
