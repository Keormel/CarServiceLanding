export const siteConfig = {
  name: "Aleks-Blits",
  description:
    "Service auto în Drochia: diagnosticare, motor, suspensie, frâne, electrică și reparația cutiei de viteze manuale. Garanție 6 luni.",
  url: "https://aleks-blits.site",
  phone: "+373 68 733 376",
  phoneHref: "tel:+37368733376",
  email: "aleksbl1tz77@bk.ru",
  address: "Drochia, Str. Industriala 2",
  workingHours: "09:00-19:00",
  map: {
    // Точка из Google Maps: https://maps.app.goo.gl/YbEgPk8qwBzn978x5
    shareUrl: "https://maps.app.goo.gl/YbEgPk8qwBzn978x5",
    placeName: "Autoservice",
    placeId: "0x40ccaf49e6d1ab7b:0x4c998ec8257a5b21",
    lat: 48.0371247,
    lng: 27.8126049
  }
};

/** Google Maps embed, привязанный к конкретной точке (place id), без API-ключа. */
export function getMapEmbedSrc(language: string) {
  const { lat, lng, placeId, placeName } = siteConfig.map;
  return (
    "https://www.google.com/maps/embed?pb=" +
    `!1m18!1m12!1m3!1d1200!2d${lng}!3d${lat}` +
    "!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1" +
    `!3m3!1m2!1s${encodeURIComponent(placeId)}!2s${encodeURIComponent(placeName)}` +
    `!5e0!3m2!1s${language}!2smd!4v1764460800000`
  );
}

export function getMapDirectionsHref() {
  const { lat, lng } = siteConfig.map;
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}
