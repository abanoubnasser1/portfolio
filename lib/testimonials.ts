export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar?: string;
}

// Placeholder quotes, not from real clients: keep them off the site.
// Replace them with real ones before setting this to true.
export const showTestimonials: boolean = false;

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Ahmed Sanad",
    role: "Founder, Al Sultan Omar",
    quote:
      "Working with Abanoub was a smooth and genuinely creative experience. He understood our vision from the first call and translated it into a brand identity that felt exactly right.",
  },
  {
    id: "2",
    name: "Ahmed Alaa",
    role: "Marketing Lead, Run Agency",
    quote:
      "Professional, fast, and full of thoughtful ideas. The final identity elevated how our brand is perceived across every touchpoint.",
  },
  {
    id: "3",
    name: "Mustafa Elsaeed",
    role: "CEO, Mixiana",
    quote:
      "Clear communication throughout the whole process, and the result exceeded what we imagined. Highly recommend for any branding project.",
  },
];