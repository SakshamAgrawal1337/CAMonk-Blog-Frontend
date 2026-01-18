import { useState } from "react";
import BlogList from "@/components/BlogList";
import BlogDetail from "@/components/BlogDetail";
import CreateBlogForm from "@/components/CreateBlogForm";
import { Button } from "@/components/ui/button";

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  return (
    <div className="min-h-screen p-6">
      <div className="mb-6">
        <Button onClick={() => setShowCreateForm(!showCreateForm)}>
          {showCreateForm ? "Hide Create Form" : "Create New Blog"}
        </Button>
      </div>

      {showCreateForm && (
        <div className="mb-6">
          <CreateBlogForm />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <BlogList onSelect={setSelectedId} />
        </div>

        <div className="md:col-span-2 border rounded-lg p-4">
          <BlogDetail blogId={selectedId} />
        </div>
      </div>
    </div>
  );
}
