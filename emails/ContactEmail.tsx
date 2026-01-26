import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
  Link,
  Row,
  Column,
} from "@react-email/components";

interface ContactEmailProps {
  name: string;
  email: string;
  message: string;
}

export default function ContactEmail({ name, email, message }: ContactEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>New message from {name} via your portfolio</Preview>
      <Body style={main}>
        <Container style={container}>
          {/* Header */}
          <Section style={header}>
            <Heading style={logo}>Jad Elfanity</Heading>
            <Text style={subtitle}>Portfolio Contact</Text>
          </Section>

          {/* Main Content */}
          <Section style={content}>
            <Heading style={title}>New Contact Message</Heading>
            <Text style={paragraph}>
              You have received a new message from your portfolio contact form.
            </Text>

            {/* Sender Info Card */}
            <Section style={infoCard}>
              <Row>
                <Column>
                  <Text style={label}>From</Text>
                  <Text style={value}>{name}</Text>
                </Column>
              </Row>
              <Row style={{ marginTop: "12px" }}>
                <Column>
                  <Text style={label}>Email</Text>
                  <Link href={`mailto:${email}`} style={emailLink}>
                    {email}
                  </Link>
                </Column>
              </Row>
            </Section>

            {/* Message */}
            <Section style={messageSection}>
              <Text style={label}>Message</Text>
              <Text style={messageText}>{message}</Text>
            </Section>

            {/* Reply Button */}
            <Section style={buttonContainer}>
              <Link href={`mailto:${email}`} style={button}>
                Reply to {name}
              </Link>
            </Section>
          </Section>

          <Hr style={divider} />

          {/* Footer */}
          <Section style={footer}>
            <Text style={footerText}>
              This email was sent from your portfolio website contact form.
            </Text>
            <Text style={footerLinks}>
              <Link href="https://github.com/DjoElfanity" style={footerLink}>
                GitHub
              </Link>
              {" · "}
              <Link href="https://www.linkedin.com/in/jad-elfanity-b1213925a/" style={footerLink}>
                LinkedIn
              </Link>
            </Text>
            <Text style={copyright}>
              © {new Date().getFullYear()} Jad Elfanity. All rights reserved.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

// Styles
const main = {
  backgroundColor: "#f6f9fc",
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, sans-serif',
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "0",
  marginTop: "32px",
  marginBottom: "32px",
  borderRadius: "12px",
  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.07)",
  maxWidth: "600px",
  overflow: "hidden" as const,
};

const header = {
  backgroundColor: "#0f172a",
  padding: "32px 40px",
  textAlign: "center" as const,
};

const logo = {
  color: "#ffffff",
  fontSize: "28px",
  fontWeight: "700",
  margin: "0",
  letterSpacing: "-0.5px",
};

const subtitle = {
  color: "#94a3b8",
  fontSize: "14px",
  margin: "8px 0 0 0",
  textTransform: "uppercase" as const,
  letterSpacing: "1px",
};

const content = {
  padding: "40px",
};

const title = {
  color: "#1e293b",
  fontSize: "24px",
  fontWeight: "600",
  margin: "0 0 16px 0",
};

const paragraph = {
  color: "#64748b",
  fontSize: "16px",
  lineHeight: "24px",
  margin: "0 0 24px 0",
};

const infoCard = {
  backgroundColor: "#f8fafc",
  borderRadius: "8px",
  padding: "20px",
  marginBottom: "24px",
  border: "1px solid #e2e8f0",
};

const label = {
  color: "#64748b",
  fontSize: "12px",
  fontWeight: "600",
  textTransform: "uppercase" as const,
  letterSpacing: "0.5px",
  margin: "0 0 4px 0",
};

const value = {
  color: "#1e293b",
  fontSize: "16px",
  fontWeight: "500",
  margin: "0",
};

const emailLink = {
  color: "#3b82f6",
  fontSize: "16px",
  fontWeight: "500",
  textDecoration: "none",
};

const messageSection = {
  marginBottom: "32px",
};

const messageText = {
  color: "#334155",
  fontSize: "16px",
  lineHeight: "26px",
  margin: "8px 0 0 0",
  padding: "16px",
  backgroundColor: "#f8fafc",
  borderRadius: "8px",
  borderLeft: "4px solid #3b82f6",
  whiteSpace: "pre-wrap" as const,
};

const buttonContainer = {
  textAlign: "center" as const,
};

const button = {
  backgroundColor: "#3b82f6",
  borderRadius: "8px",
  color: "#ffffff",
  display: "inline-block",
  fontSize: "16px",
  fontWeight: "600",
  padding: "14px 32px",
  textDecoration: "none",
  textAlign: "center" as const,
};

const divider = {
  borderColor: "#e2e8f0",
  margin: "0",
};

const footer = {
  padding: "32px 40px",
  textAlign: "center" as const,
};

const footerText = {
  color: "#94a3b8",
  fontSize: "14px",
  margin: "0 0 16px 0",
};

const footerLinks = {
  margin: "0 0 16px 0",
};

const footerLink = {
  color: "#64748b",
  fontSize: "14px",
  textDecoration: "none",
};

const copyright = {
  color: "#cbd5e1",
  fontSize: "12px",
  margin: "0",
};
