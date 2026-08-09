import './globals.css'

export const metadata = {
  title: 'MKS Podlasie — Match Report',
  description: 'Match analytics for MKS Podlasie Sokołów Podlaski, powered by Calcio AC',
  icons: { icon: '/mks-crest.png' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
