import { SignIn } from "@clerk/nextjs";

export default function Page() {

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-bl from-gray-900 to-indigo-900 ">
        <div className="flex flex-shrink-0 items-center justify-center w-full h-full ">
          <SignIn />
      </div>
    </div>
  );
}
