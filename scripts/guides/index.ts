import type { GuideSeed } from "./types";
import { corporateGifting } from "./corporate-gifting";
import { ontarioGiftingCalendar } from "./ontario-gifting-calendar";
import { giftMessage } from "./gift-message";
import { choosingABasket } from "./choosing-a-basket";
import { diwaliGiftHampers } from "./diwali-gift-hampers";
import { realtorClosingGifts } from "./realtor-closing-gifts";
import { corporateGiftHampers } from "./corporate-gift-hampers";
import { birthdayGiftBaskets } from "./birthday-gift-baskets";
import { anniversaryGifts } from "./anniversary-gifts";
import { christmasGiftBaskets } from "./christmas-gift-baskets";
import { diwaliVisitEtiquette } from "./diwali-visit-etiquette";
import { christmasGiftsAtWork } from "./christmas-gifts-at-work";
import { christmasGiftIdeas } from "./christmas-gift-ideas";
import { personalCorporateChristmasGifts } from "./personal-corporate-christmas-gifts";
import { sympathyGifts } from "./sympathy-gifts";
import { getWellGifts } from "./get-well-gifts";
import { housewarmingGifts } from "./housewarming-gifts";
import { christmasHostGifts } from "./christmas-host-gifts";
import { retirementGifts } from "./retirement-gifts";
import { lastMinuteChristmasGifts } from "./last-minute-christmas-gifts";
import { sendGiftToCanada } from "./send-gift-to-canada";
import { milestoneBirthdayGifts } from "./milestone-birthday-gifts";
import { customGiftHamper } from "./custom-gift-hamper";
import { teacherChristmasGifts } from "./teacher-christmas-gifts";
import { holidayTipping } from "./holiday-tipping";
import { remoteEmployeeGifts } from "./remote-employee-gifts";
import { thankYouGiftsHospitalStaff } from "./thank-you-gifts-hospital-staff";
import { specialBirthdayGift } from "./special-birthday-gift";
import { anniversarySurprise } from "./anniversary-surprise";
import { sameDayDeliveryGta } from "./same-day-delivery-gta";
import { holidaySeasonGifts } from "./holiday-season-gifts";
import { sendBirthdayGiftFromAbroad } from "./send-birthday-gift-from-abroad";
import { specialOccasionGifts } from "./special-occasion-gifts";
import { spaGiftHampers } from "./spa-gift-hampers";
import { corporateClientsStory } from "./corporate-clients-story";
import { sendGiftFromAustralia } from "./send-gift-from-australia";
import { sendGiftFromIndia } from "./send-gift-from-india";
import { sendGiftFromChina } from "./send-gift-from-china";
import { sendGiftFromJapan } from "./send-gift-from-japan";
import { sendGiftFromSouthKorea } from "./send-gift-from-south-korea";
import { sendGiftFromPhilippines } from "./send-gift-from-philippines";
import { christmasCardMessages } from "./christmas-card-messages";
import { newYearGiftsAndWishes } from "./new-year-gifts-and-wishes";
import { newYearGiftIdeas } from "./new-year-gift-ideas";
import { newYearCorporateGifts } from "./new-year-corporate-gifts";
import { sendGiftsFromBritishColumbia } from "./send-gifts-from-british-columbia";
import { sendGiftsFromAlberta } from "./send-gifts-from-alberta";
import { sendGiftsFromQuebec } from "./send-gifts-from-quebec";
import { sendGiftsFromManitoba } from "./send-gifts-from-manitoba";
import { lohriSankrantiPongalGifts } from "./lohri-sankranti-pongal-gifts";
import { dryJanuaryGifts } from "./dry-january-gifts";
import { valentinesDayGifts } from "./valentines-day-gifts";
import { orthodoxChristmasGifts } from "./orthodox-christmas-gifts";
import { birthdayGiftsByAge } from "./birthday-gifts-by-age";
import { anniversaryGiftsByAge } from "./anniversary-gifts-by-age";

/**
 * Guides cross-link to each other, so adding one means checking the others
 * still point at slugs that exist. The seeder verifies every internal
 * /guides/... link resolves within this set before it writes anything.
 */
export const GUIDES: GuideSeed[] = [
  corporateGifting,
  ontarioGiftingCalendar,
  giftMessage,
  choosingABasket,
  diwaliGiftHampers,
  realtorClosingGifts,
  corporateGiftHampers,
  birthdayGiftBaskets,
  anniversaryGifts,
  christmasGiftBaskets,
  diwaliVisitEtiquette,
  christmasGiftsAtWork,
  christmasGiftIdeas,
  personalCorporateChristmasGifts,
  sympathyGifts,
  getWellGifts,
  housewarmingGifts,
  christmasHostGifts,
  retirementGifts,
  lastMinuteChristmasGifts,
  sendGiftToCanada,
  milestoneBirthdayGifts,
  customGiftHamper,
  teacherChristmasGifts,
  holidayTipping,
  remoteEmployeeGifts,
  thankYouGiftsHospitalStaff,
  specialBirthdayGift,
  anniversarySurprise,
  sameDayDeliveryGta,
  holidaySeasonGifts,
  sendBirthdayGiftFromAbroad,
  specialOccasionGifts,
  spaGiftHampers,
  corporateClientsStory,
  sendGiftFromAustralia,
  sendGiftFromIndia,
  sendGiftFromChina,
  sendGiftFromJapan,
  sendGiftFromSouthKorea,
  sendGiftFromPhilippines,
  christmasCardMessages,
  newYearGiftsAndWishes,
  newYearGiftIdeas,
  newYearCorporateGifts,
  sendGiftsFromBritishColumbia,
  sendGiftsFromAlberta,
  sendGiftsFromQuebec,
  sendGiftsFromManitoba,
  lohriSankrantiPongalGifts,
  dryJanuaryGifts,
  valentinesDayGifts,
  orthodoxChristmasGifts,
  birthdayGiftsByAge,
  anniversaryGiftsByAge,
];

/**
 * Guides that exist in the database but were written in the admin or by a
 * one-off script, so they have no file here. Listed so a seeded guide can link
 * to them without the seeder's cross-link check calling the link broken.
 */
export const LIVE_ONLY_GUIDE_SLUGS = [
  "birthday-gifts-for-someone-who-doesnt-want-anything",
  "what-to-send-when-a-friend-has-a-baby",
  "inara-candles-corporate-gifts",
];

export type { GuideSeed };
