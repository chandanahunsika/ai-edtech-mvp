"use client";
import { useAuth } from "@/components/AuthProvider";
import { db } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";

export default function AvatarChoice() {
  const { user } = useAuth();
  const router = useRouter();

  async function choose(type: "girl" | "man") {
    if (!user) {
      alert("Please log in first");
      return;
    }
    const ref = doc(db, "users", user.uid);
    await setDoc(ref, { avatar: type }, { merge: true });
    alert("Avatar saved ?");
    router.push("/"); // go back home
  }

  return (
    <div style={{ maxWidth: 480, margin: "48px auto", textAlign: "center" }}>
      <h1>Choose Your Avatar</h1>
      <p>Select who will guide you through lessons:</p>
      <div style={{ display: "flex", gap: 24, justifyContent: "center", marginTop: 24 }}>
        <button onClick={() => choose("girl")} style={{ padding: 20, fontSize: 18 }}>?? Girl</button>
        <button onClick={() => choose("man")} style={{ padding: 20, fontSize: 18 }}>?? Man</button>
      </div>
    </div>
  );
}
