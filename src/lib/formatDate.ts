/**
 * Formats a date string to a readable date format (e.g., "Jan 1, 2024")
 * @param dateString - The date string to format (ISO format or standard date string)
 * @returns Formatted date string or fallback values
 */
export const formatDate = (dateString: string | null | undefined): string => {
  if (!dateString) return 'N/A';
  try {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return dateString;
  }
};

/**
 * Formats a date string and returns a label like "Premiered: Jan 1, 2024"
 * @param dateString - The date string to format
 * @param label - The label to prepend (e.g., "Premiered", "Ended")
 * @returns Formatted date string with label or default text
 */
export const formatDateWithLabel = (
  dateString: string | null | undefined,
  label: string
): string => {
  if (!dateString) return `${label}: Unknown`;
  return `${label}: ${formatDate(dateString)}`;
};
