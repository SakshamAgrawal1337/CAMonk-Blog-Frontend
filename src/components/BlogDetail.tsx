import { useQuery } from "@tanstack/react-query";
import { getBlogById } from "@/api/blogs";
import type { Blog } from "@/types/blog";
import { Skeleton } from "@/components/ui/skeleton";

type Props = { blogId: string | null };

export default function BlogDetail({ blogId }: Props) {
  const { data, isLoading, isError } = useQuery<Blog>({
    queryKey: ["blog", blogId],
    queryFn: () => getBlogById(blogId!),
    enabled: !!blogId,
  });

  if (!blogId) return <p className="text-sm text-gray-500">Select a blog to view details</p>;
  if (isLoading) return <Skeleton className="h-64 w-full" />;
  if (isError) return <p className="text-red-500">Failed to load blog.</p>;
  if (!data) return null;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      
    });
  };

  return (
    <div className="space-y-4">
      <img src={data.coverImage} alt={data.title} className="w-full h-60 object-cover rounded-lg" />
      <br></br>
      <h1 className="text-5xl font-bold">{data.title}</h1>
      <br></br>


<table className="w-full text-left text-sm text-gray-700 border border-gray-300 rounded-xl overflow-hidden bg-gray-50">
  <thead className="bg-gray-100">
    <tr>
      <th className="px-4 py-2 font-semibold text-center border-r border-gray-300">
        Category
      </th>
      <th className="px-4 py-2 font-semibold text-center">
        Posted on
      </th>
    </tr>
  </thead>

  <tbody className="font-bold text-lg text-gray-800">
    <tr>
      <td className="px-4 py-2 text-center border-r border-gray-300">
        {data.category.join(", ")}
      </td>
      <td className="px-4 py-2 text-center">
        {formatDate(data.date)}
      </td>
    </tr>
  </tbody >
</table>

<br></br>
      <p className="text-gray-800 font-semibold italic mt-2">{data.description}</p>
      <p className="text-gray-700 whitespace-pre-line mt-4">{data.content}</p>
    </div>
  );
}
