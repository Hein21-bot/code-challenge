import toast from "react-hot-toast";

export function toastSuccess(message: string) {
  toast.success(message, {
    duration: 3000,
    position: "top-center",
  });
}

export function toastError(message: string) {
  toast.error(message, {
    duration: 4000,
    position: "top-center",
  });
}

export function toastInfo(message: string) {
  toast(message, {
    duration: 3000,
    position: "top-center",
    icon: "ℹ️",
  });
}
