import { axiosInstance } from "@/lib/axios";
import type { RegisterSchema } from "@/schemas/auth";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

function useRegister() {
  return useMutation({
    mutationFn: async (values: RegisterSchema) => {
      await axiosInstance.post("/users/register", {
        name: values.name,
        email: values.email,
        password: values.password,
      });
    },
    onSuccess: () => {
      toast.success("Register success!");
    },
    onError: () => {
      toast.error("Register failed!");
    },
  });
}

export default useRegister;
