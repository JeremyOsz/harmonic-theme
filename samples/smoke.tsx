/**
 * Harmonic smoke sample — open this file with the theme and use
 * "Developer: Inspect Editor Tokens and Scopes" on identifiers below.
 */

import React, { useMemo } from 'react'

const ACCENT = 0xc1121f

export interface HarmonicSampleProps {
  readonly title: string
  disabled?: boolean
}

export async function fetchHarmonicTheme(): Promise<HarmonicSampleProps> {
  const data = await Promise.resolve({ title: 'Harmonic', disabled: false })
  return data
}

export const HarmonicSample: React.FC<HarmonicSampleProps> = ({ title, disabled }) => {
  const subtitle = useMemo(() => `"${title}"`.toUpperCase(), [title])

  if (disabled) {
    return <span aria-hidden>{subtitle}</span>
  }

  return (
    <section className="harmonic" data-accent={ACCENT}>
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </section>
  )
}
