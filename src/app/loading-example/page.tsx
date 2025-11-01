
async function getData() {
    await new Promise((resolve)=> setTimeout(resolve, 2000));

    return {
        stats: {
            users: 10000
        }
    }
}
export default async function Loading() {

    const data = await getData();
    return (
        <div className="p-4">
           <h1>Loading</h1>
           <p className="font-bold text-sm">Users:{data.stats.users}</p>
        </div>
    )
}