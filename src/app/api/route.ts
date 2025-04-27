export async function GET(request: Request) {
    const data={id: 1, name: 'ahmad'}
    return Response.json(data)
}