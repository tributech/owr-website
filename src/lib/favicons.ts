export async function refreshFavicons(
  icons: Iterable<Pick<HTMLLinkElement, 'href'>>,
  load: () => Promise<{ theme: string } | null>,
): Promise<void> {
  const result = await load().catch(() => null)
  const theme = result?.theme
  const prefix = theme === 'christmas' || theme === 'new_year' ? `/${theme}` : ''
  for (const icon of icons) {
    icon.href = `${prefix}/${icon.href.split('/').pop()}`
  }
}
