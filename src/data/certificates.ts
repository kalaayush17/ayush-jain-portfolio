export type Certificate = {
  title: string;
  issuer: string;
  issuedAt: string;
  credentialId?: string;
  credentialUrl?: string;
  imageUrl?: string;
};

// Add or remove certificate entries here. Store certificate images in public/certificates/.
export const certificates: Certificate[] = [];
