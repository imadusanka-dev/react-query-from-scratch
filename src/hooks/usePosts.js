import { useQuery } from "../react-query"

export const usePosts = () => {
    return useQuery({
        queryKey: ["posts"],
        queryFn: async () => {
            const res = await fetch("https://jsonplaceholder.typicode.com/posts")
            return res.json()
        }
    })
}