const email = "info@detacars.com.tr";

export default function BusinessEmail() {
  // Cloudflare would rewrite the address before React can hydrate the page.
  const markup = `<!--email_off--><a class="textLink" href="mailto:${email}">${email}</a><!--/email_off-->`;
  return <span dangerouslySetInnerHTML={{ __html: markup }} />;
}
