import { AllmorrowFooter } from "./allmorrow-footer";

export function ParentFooter() {
  return (
    <AllmorrowFooter groups={[
      {
        title: "Studio",
        links: [
          ["Write a letter", "/studio/editor?tool=love-letter"],
          ["Memory Jar", "/studio/editor?tool=memory-jar"],
          ["Art4U", "/studio/editor?tool=art4u"]
        ]
      },
      {
        title: "Gifts",
        links: [
          ["Explore gifts", "/gifts"],
          ["Creators", "/creators"],
          ["Capsule", "/capsule"]
        ]
      },
      {
        title: "aRed",
        links: [
          ["Virtual gifts", "/goodies"],
          ["Sign in", "/login"]
        ]
      }
    ]}/>
  );
}
