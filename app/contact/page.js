import Menu from "@/app/components/Menu";
import { links } from "@/app/data/site";

export const metadata = { title: "Contact · Azim Usmanov" };

const bare = (url) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");

const row = (id, label, value, href, action) => ({
  id,
  label,
  value: `[${value}]`,
  href,
  action,
  panel: (
    <>
      <h3>{label}</h3>
      <p className="address">
        {value.includes("@") ? (
          <>
            {value.split("@")[0]}
            <wbr />@{value.split("@")[1]}
          </>
        ) : (
          value
        )}
      </p>
    </>
  ),
});

export default function Contact() {
  return (
    <Menu
      heading="Contact"
      note="Direct"
      groups={[
        { items: [row("email", "Email", links.email, `mailto:${links.email}`, "Send email")] },
        {
          title: "GitHub / LinkedIn",
          items: [
            row("github", "GitHub", bare(links.github), links.github, "Open GitHub"),
            row("linkedin", "LinkedIn", bare(links.linkedin), links.linkedin, "Open LinkedIn"),
          ],
        },
        { title: "Docs", items: [row("cv", "CV", "UsmanovAzim.pdf", links.cv, "Download CV")] },
      ]}
    />
  );
}
