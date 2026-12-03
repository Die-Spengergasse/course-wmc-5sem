/**
 * Formats a price in euros with two decimal places.
 * @example formatPrice(39.9) returns "€ 39.90"
 */
export function formatPrice(price: number): string {
    return `€ ${price.toFixed(2)}`;
}
