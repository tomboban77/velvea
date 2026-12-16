/**
 * The decoy field's name in the page.
 *
 * It used to be "company", which browser autofill and password managers read
 * as the organisation line of a saved address and filled in for real
 * customers. Checkout then refused them with "We couldn't process that
 * request" and nothing they could see to fix. The name below matches none of
 * the words autofill looks for (name, mail, phone, address, city, code,
 * company, card), while a script that fills every input still fills it.
 */
export const HONEYPOT_FIELD = "velvea_hp_blank";
