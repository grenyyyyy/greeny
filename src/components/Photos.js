// One place for every photo used on the new pages. Swap the links with your own photos.
const u = (id, w = 1600) => `https://images.unsplash.com/${id}?w=${w}&q=85`

export const PHOTOS = {
  forest: u('photo-1441974231531-c6227db76b6e', 2200),
  garden: u('photo-1416879595882-3373a0480b5b'),
  living: u('photo-1558904541-efa843a96f01'),
  path: u('photo-1585320806297-9794b3e4eeae'),
  pond: u('photo-1466692476868-aef1dfb1e735'),
  terrace: u('photo-1598902108854-10e335adac99'),
}