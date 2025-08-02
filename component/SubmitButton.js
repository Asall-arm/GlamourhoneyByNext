// import { useActionState } from "react";

export default function SubmitButton({ title, style, pending }) {
  // const { pending } = useActionState();

  return (
    <button type="submit" disabled={pending} className={style}>
      {title}
      {pending && (
        <div className="spinner-boarder spinner-boarder-sm ms-2"></div>
      )}
    </button>
  );
}
