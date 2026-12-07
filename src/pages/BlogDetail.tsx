import useGetBlog from "@/hooks/api/useGetBlog";
import { useParams } from "react-router";
import { Badge } from "@/components/ui/badge";
import Loading from "@/components/Loading";
import NotFound from "@/components/NotFound";

function BlogDetail() {
  const params = useParams();

  const { data: blog, isLoading } = useGetBlog(params.objectId);

  if (isLoading) {
    return <Loading />;
  }

  if (!blog) {
    return <NotFound message="Blog Not Found" showBtnHome />;
  }

  return (
    <div className="container mx-auto space-y-2 p-4">
      <Badge>{blog.category}</Badge>

      <h1 className="text-4xl font-bold">{blog.title}</h1>

      <img
        className="h-100 w-full object-cover"
        src={blog.thumbnail}
        alt="thumbnail blog"
      />

      <p>{blog.content}</p>
    </div>
  );
}

export default BlogDetail;
