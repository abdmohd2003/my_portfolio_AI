export type SocialLink = {
  label: string;
  href: string;
  ariaLabel: string;
};

export type Profile = {
  name: string;
  title: string;
  positioning: string;
  availability: string;
  email: string;
};

export type SiteConfig = {
  profile: Profile;
  socialLinks: SocialLink[];
  navigation: string[];
};
