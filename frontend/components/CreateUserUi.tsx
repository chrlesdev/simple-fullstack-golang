"use client";

import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { notify } from "@/lib/toast-utils";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function UserForm() {
  const route = useRouter();
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");

    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/go/create/user`, {
        name,
        email,
      });

      notify.success("✅ User created successfully!");
      route.push("/");
    } catch (error) {
      console.error(error);
      notify.error("⚠️ Something went wrong");
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-8">
      <div className="w-full max-w-md rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          <FieldGroup className="space-y-4">
            <div>
              <FieldLegend className="text-xl font-semibold tracking-tight">Create User</FieldLegend>
              <FieldDescription className="text-sm text-muted-foreground mt-1">Fill in the details below to add a new user to the Go backend database.</FieldDescription>
            </div>

            <div className="space-y-4 pt-2">
              <Field className="space-y-2">
                <FieldLabel className="text-sm font-medium">Username</FieldLabel>
                <Input name="name" type="text" placeholder="e.g. John Smith" className="w-full" required />
              </Field>

              <Field className="space-y-2">
                <FieldLabel className="text-sm font-medium">Email Address</FieldLabel>
                <Input name="email" type="email" placeholder="e.g. johnsmith@mail.com" className="w-full" required />
              </Field>
            </div>

            <Field orientation="horizontal" className="flex justify-end gap-3 pt-4">
              <Button type="submit">Save User</Button>
            </Field>
          </FieldGroup>
        </form>
      </div>
    </div>
  );
}
