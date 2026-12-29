// Warna dan font bersama untuk semua halaman
tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Plus Jakarta Sans"', 'sans-serif'],
                serif: ['"Cormorant Garamond"', 'serif'],
            },
            colors: {
                // Palet warna hangat/netral Modern Tropical & Japandi
                offwhite: '#FAF8F5',
                beige: '#EFEAE1',
                sand: '#E2D9C8',
                oak: '#9C7A54',
                oakDark: '#7D5F3D',
                matte: '#1F1E1C',
                muted: '#6B665F',
            }
        }
    }
}
