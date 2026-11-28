/**
 * One real photo per subject, shown next to the subject on the dashboard.
 *
 * Pictures are real photographs, never drawn by Setu.
 * Each one is a Wikimedia Commons file that passed scripts/fetch-commons-image.mjs
 * (CC0 / public domain / CC BY / CC BY-SA only), cropped to a 240x170 thumbnail in
 * public/subject-media/. The credit is shown on /credits, linked under the list.
 * To swap one: fetch the new file with `npm run fetch:commons`, resize it into
 * public/subject-media/<id>.jpg, and update its entry here.
 */
export interface SubjectImage {
  src: string;
  alt: string;
  credit: { title: string; author: string; licence: string; sourceUrl: string };
}

const c = (title: string, author: string, licence: string, sourceUrl: string) => ({ title, author, licence, sourceUrl });

export const SUBJECT_IMAGES: Record<string, SubjectImage> = {
  math: {
    src: "/subject-media/math.jpg",
    alt: "A brass protractor and a pair of compasses",
    credit: c("Brass Protractor", "Compo", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Brass_Protractor.jpg"),
  },
  science: {
    src: "/subject-media/science.jpg",
    alt: "A microscope in a school laboratory",
    credit: c("Microscope - school laboratory (1)", "Kvr.lohith", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Microscope_-_school_laboratory_(1).jpg"),
  },
  english: {
    src: "/subject-media/english.jpg",
    alt: "A stack of old books",
    credit: c("Old Books 01", "Ch. Maderthoner", "CC0", "https://commons.wikimedia.org/wiki/File:Old_Books_01.JPG"),
  },
  societies: {
    src: "/subject-media/societies.jpg",
    alt: "An old map of the world in two hemispheres",
    credit: c(
      "1794 Samuel Dunn Wall Map of the World in Hemispheres",
      "Thomas Kitchin",
      "Public domain",
      "https://commons.wikimedia.org/wiki/File:1794_Samuel_Dunn_Wall_Map_of_the_World_in_Hemispheres_-_Geographicus_-_World2-dunn-1794.jpg"
    ),
  },
  language: {
    src: "/subject-media/language.jpg",
    alt: "An open dictionary",
    credit: c("Compact Oxford English Dictionary 2", "Cullen328", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Compact_Oxford_English_Dictionary_2.jpg"),
  },
  arts: {
    src: "/subject-media/arts.jpg",
    alt: "A paint palette with red and yellow paint, tubes and brushes",
    credit: c("Red and yellow paint palette", "quattrostagioni", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Red_and_yellow_paint_palette.jpg"),
  },
  phe: {
    src: "/subject-media/phe.jpg",
    alt: "A badminton racket and shuttlecock",
    credit: c(
      "Rachetă de badminton şi fluturaş",
      "Vladimir Maftei",
      "CC BY-SA 4.0",
      "https://commons.wikimedia.org/wiki/File:Rachet%C4%83_de_badminton_%C5%9Fi_flutura%C5%9F.jpg"
    ),
  },
  design: {
    src: "/subject-media/design.jpg",
    alt: "A 3D printer with blue printed models",
    credit: c("3D Printing", "MukhtaromST", "CC0", "https://commons.wikimedia.org/wiki/File:3D_Printing.jpg"),
  },
  accountancy: {
    src: "/subject-media/accountancy.jpg",
    alt: "A calculator",
    credit: c("Sharp Scientific Calculator", "Matti Blume", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Sharp_Scientific_Calculator.jpg"),
  },
  business: {
    src: "/subject-media/business.jpg",
    alt: "A market stall in Burrabazar, Kolkata",
    credit: c("Burrabazar Market in Kolkata 11", "Kritzolina", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Burrabazar_Market_in_Kolkata_11.jpg"),
  },
  economics: {
    src: "/subject-media/economics.jpg",
    alt: "Indian one rupee coins",
    credit: c("One Rupee Indian coins", "Reserve Bank of India / Kshitij Gupta", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:One_Rupee_Indian_coins.JPG"),
  },
};
