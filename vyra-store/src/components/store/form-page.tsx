import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faCircleCheck, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
export function FormPage({ kind }: { kind: "contact" | "login" | "register" }) {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const title =
    kind === "contact"
      ? "Let’s talk games."
      : kind === "login"
        ? "Welcome back."
        : "Join the next adventure.";
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const data = new FormData(e.currentTarget);
    const password = String(data.get("password") ?? "");
    if (kind === "register" && password !== data.get("confirm")) {
      setError("Your passwords don’t match.");
      toast.error("Your passwords don’t match.");
      return;
    }
    setSubmitted(true);
    toast.success(
      kind === "contact" ? "Message validated — demo only." : "Details validated — demo only.",
    );
  }
  return (
    <section className="container-store page-content">
      <div className="form-page">
        <span className="eyebrow">
          {kind === "contact" ? "Here for our players" : "The VYRA community"}
        </span>
        <h1>{title}</h1>
        <p className="text-muted-foreground text-sm leading-7">
          {kind === "contact"
            ? "A question, a recommendation, or your next favourite game. We’d love to hear it."
            : kind === "login"
              ? "Your next favourite game is just around the corner."
              : "One place for all the worlds you want to explore."}
        </p>
        {submitted ? (
          <div className="form-status mt-8" role="status">
            <FontAwesomeIcon icon={faCircleCheck} />
            <h2>{kind === "contact" ? "Your message looks great." : "Your details look great."}</h2>
            <p className="demo-note">
              {kind === "contact"
                ? "This is a frontend demo. Your message was validated but not sent."
                : "This is a frontend demo. No account was created and you are not signed in."}
            </p>
            <Button variant="outline" className="mt-4" onClick={() => setSubmitted(false)}>
              Back to form
            </Button>
          </div>
        ) : (
          <form className="store-form" onSubmit={submit}>
            {kind !== "login" && (
              <label>
                Your name
                <input
                  className="field"
                  name="name"
                  required
                  minLength={2}
                  autoComplete="name"
                  placeholder="Alex Morgan"
                />
              </label>
            )}
            <label>
              Email address
              <input
                className="field"
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
              />
            </label>
            {kind === "contact" ? (
              <>
                <label>
                  Subject
                  <select name="subject" className="field">
                    <option>General question</option>
                    <option>Game recommendations</option>
                    <option>Order support</option>
                  </select>
                </label>
                <label>
                  Your message
                  <textarea
                    className="field"
                    name="message"
                    required
                    minLength={10}
                    placeholder="What’s on your mind?"
                  />
                </label>
              </>
            ) : (
              <>
                <label>
                  Password
                  <input
                    className="field"
                    name="password"
                    type="password"
                    required
                    minLength={8}
                    autoComplete={kind === "login" ? "current-password" : "new-password"}
                    placeholder="At least 8 characters"
                  />
                </label>
                {kind === "register" && (
                  <label>
                    Confirm password
                    <input
                      className="field"
                      type="password"
                      name="confirm"
                      required
                      minLength={8}
                      autoComplete="new-password"
                      placeholder="Enter your password again"
                    />
                  </label>
                )}
              </>
            )}
            {error && (
              <p className="text-destructive text-xs" role="alert">
                {error}
              </p>
            )}
            <Button variant="cinematic" type="submit">
              {kind === "contact" ? (
                <>
                  <FontAwesomeIcon icon={faEnvelope} />
                  Send demo message
                </>
              ) : kind === "login" ? (
                "Demo sign in"
              ) : (
                "Create demo account"
              )}
              <FontAwesomeIcon icon={faArrowRight} />
            </Button>
            <p className="demo-note">
              {kind === "contact"
                ? "Demo form — messages are not delivered."
                : "Demo experience — no real accounts or authentication."}
            </p>
          </form>
        )}
        {kind !== "contact" && (
          <p className="mt-6 text-center text-xs text-muted-foreground">
            {kind === "login" ? "New to VYRA?" : "Already part of the crew?"}{" "}
            <Link className="text-rose" to={kind === "login" ? "/register" : "/login"}>
              {kind === "login" ? "Create an account" : "Sign in"}{" "}
              <FontAwesomeIcon icon={faArrowRight} className="inline size-3" />
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
