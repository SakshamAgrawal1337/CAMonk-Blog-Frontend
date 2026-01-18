import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBlog, getBlogs } from "@/api/blogs";
import type { CreateBlogData } from "@/types/blog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const inputClass =
  "rounded-xl border border-slate-300 bg-gray-100 shadow-sm \
   text-slate-900 placeholder:text-slate-400 \
   focus:border-slate-800 focus:ring-2 focus:ring-slate-800/30 \
   hover:border-slate-400 transition-all duration-200";

export default function CreateBlogForm() {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState<CreateBlogData>({
    id: "",
    title: "",
    category: [],
    description: "",
    coverImage: "",
    content: "",
    date: "",
  });
  const [categoryInput, setCategoryInput] = useState("");

  const mutation = useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
      setFormData({
        id: "",
        title: "",
        category: [],
        description: "",
        coverImage: "",
        content: "",
        date: "",
      });
      setCategoryInput("");
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title && formData.description && formData.content) {
      // Fetch current blogs to determine the next ID
      const blogs = await queryClient.fetchQuery({
        queryKey: ["blogs"], queryFn: getBlogs,
      });
      const maxId = blogs.reduce((max, blog) => {
        const idNum = parseInt(blog.id, 10);
        return isNaN(idNum) ? max : Math.max(max, idNum);
      }, 0);
      const newId = (maxId + 1).toString();

      mutation.mutate({
        ...formData, id: newId, date: new Date().toISOString(),
      });
    }
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCategoryInput(value);
    setFormData({
      ...formData, category: value.split(",").map((c) => c.trim().toUpperCase()).filter(Boolean),
    });
  };

  return (
    <Card className="max-w-3xl mx-auto shadow-xl border border-gray-200 rounded-3xl">
      <CardHeader className="bg-gray-50 px-6 py-4">
        <CardTitle className="text-3xl font-bold text-gray-800">
          Create New Blog
        </CardTitle>
      </CardHeader>

      <CardContent className="px-6 py-6">
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Title */}
          <div className="flex flex-col">
            <label className="mb-2 text-base font-semibold text-gray-700">
              Title <span className="text-red-300">*</span>
            </label>
            <Input
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter blog title"
              className={inputClass}
              required
            />
          </div>

          {/* Categories */}
          <div className="flex flex-col">
            <div className="flex items-center mb-2">
              <label className="text-base font-semibold text-gray-700">
                Categories
              </label>
              <button
                type="button"
                className="ml-2 w-4 h-4 text-[7px] font-bold text-black bg-white border-black rounded-[100%] flex items-center justify-center hover:bg-black hover:text-white transition-colors"
                title="Add multiple categories separated by commas (e.g., Finance, Tech, AI)">
                <i>i</i>
              </button>
            </div>

            <Input
              value={categoryInput} onChange={handleCategoryChange}
              placeholder="Finance, Tech, AI" className={inputClass}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleSubmit(e as any);
                }
              }}
            />
          </div>

          {/* Cover Image */}
          <div className="flex flex-col">
            <label className="mb-2 text-base font-semibold text-gray-700">
              Cover Image
            </label>
            <Input type="file" accept="image/*" className={`${inputClass} cursor-pointer`}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = (event) => {
                    setFormData({...formData, coverImage: event.target?.result as string,});
                  };
                  reader.readAsDataURL(file);
                }
              }}
            />
          </div>

          {/* Description */}
          <div className="flex flex-col">
            <label className="mb-2 text-base font-semibold text-gray-700">
              Description <span className="text-red-300">*</span>
            </label>
            <Textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Short summary of the blog" className={inputClass} required />
          </div>

          {/* Content */}
          <div className="flex flex-col">
            <label className="mb-2 text-base font-semibold text-gray-700">
              Content <span className="text-red-300">*</span>
            </label>
            <Textarea
              value={formData.content}
              onChange={(e) =>
                setFormData({ ...formData, content: e.target.value })
              }
              placeholder="Write the full blog content here..." rows={10} className={inputClass} required
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e as any);
                }
              }}
            />
          </div>

          {/* Submit */}
          <Button
            type="submit" disabled={mutation.isPending}
            className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold shadow-md transition-all" >
            {mutation.isPending ? "Creating..." : "Create Blog"}
          </Button>

          {mutation.isError && (
            <p className="text-red-500 text-sm text-center"> Failed to create blog. Please try again. </p>
          )}

          {mutation.isSuccess && (
            <p className="text-green-500 text-sm text-center"> Blog created successfully! </p>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
