export type Home = {
  slug: string;
  title: string;
  description?: string;
  /** Static tour page in public/homes/ */
  href: string;
  /** Preview image in public/homes/ */
  image?: string;
  /** Optional film (.mp4) in public/homes/ */
  film?: string;
};

// To add a home: drop its .html (and an optional preview .jpg) into
// public/homes/, then add an entry here.
export const HOMES: Home[] = [
  {
    slug: "326-27th",
    title: "326 27th Street",
    description: "3D walkthrough.",
    href: "/homes/326-27th.html",
    image: "/homes/326-27th.jpg",
    film: "/homes/326-27th.mp4",
  },
  {
    slug: "studio",
    title: "Studio",
    description: "3D walkthrough.",
    href: "/homes/studio.html",
    image: "/homes/studio.jpg",
  },
];
