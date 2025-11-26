# MEME EATER Web3 Dashboard Design Guidelines

## Design Approach: DeFi-Native Interface System

**Selected Approach**: Hybrid system drawing from leading DeFi platforms (Uniswap, Aave, Rainbow Wallet) with Material Design principles for consistency and trust.

**Key Principles**:
1. Security and Trust First - Professional, uncluttered interfaces
2. Data Clarity - Financial information must be instantly scannable
3. Action Hierarchy - Critical transactions stand out, destructive actions are protected
4. Progressive Disclosure - Complex features revealed when needed

---

## Typography

**Font Stack**: 
- Primary: Inter (via Google Fonts) - for UI, data, and body text
- Monospace: JetBrains Mono - for addresses, token amounts, transaction hashes

**Hierarchy**:
- Dashboard Headers: text-2xl md:text-3xl, font-semibold
- Section Titles: text-xl, font-semibold
- Card Headers: text-lg, font-medium
- Body Text: text-base, font-normal
- Data/Numbers: text-lg md:text-xl, font-semibold (monospace for crypto values)
- Labels: text-sm, font-medium, uppercase tracking-wide
- Captions/Helper Text: text-xs, font-normal

---

## Layout System

**Spacing Primitives**: Use Tailwind units 2, 4, 6, 8, 12, 16
- Micro spacing (icons, inline elements): space-2
- Component padding: p-4 to p-6
- Card spacing: p-6 to p-8
- Section gaps: gap-6 to gap-8
- Page margins: px-4 md:px-8, py-8 md:py-12

**Grid Structure**:
- Dashboard: 12-column grid with responsive breakpoints
- Main content: max-w-7xl mx-auto
- Stats cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Two-column layouts: grid-cols-1 lg:grid-cols-2 gap-6

---

## Component Library

### Navigation
**Top Bar**: Sticky header with wallet connection, network selector, user balance
- Height: h-16, px-6
- Logo left, wallet connection right
- Network badge showing current chain

**Sidebar** (Desktop): Fixed left sidebar, w-64
- Navigation items: py-3 px-4, rounded-lg
- Active state: distinct treatment
- Icon + label pattern

**Mobile**: Bottom tab bar with 4-5 primary actions

### Cards & Containers
**Dashboard Cards**: Elevated cards with rounded-xl, p-6
- Header: icon + title + optional action button
- Content area: data visualization or metrics
- Footer: timestamp or additional context

**Stat Cards**: Compact metric display
- Large number (balance/supply)
- Label below
- Optional change indicator (+/- percentage)

**Transaction Cards**: List item pattern
- Icon/avatar left
- Primary text (action type)
- Secondary text (timestamp, amount)
- Status badge right

### Data Display
**Balance Display**: 
- Large monospace numbers
- Symbol/ticker in regular weight
- USD value in smaller, muted text below

**Progress Indicators**:
- Linear progress for supply caps (21M MEAT, 21K NFTs)
- Ring/circular progress for percentage-based metrics
- Color coding: green (growth), amber (warning), red (limits)

**Charts**: Use Chart.js or Recharts
- Line charts for price history
- Bar charts for transaction volume
- Pie charts for liquidity distribution

### Forms & Inputs
**Input Fields**:
- Border style with rounded-lg
- Focus state with prominent border
- Label above, helper text below
- Max button for token inputs (sets to balance)

**Token Input**: 
- Large input field with token selector dropdown
- Balance shown below with "Use Max" button
- USD conversion displayed

**Buttons**:
- Primary (Connect/Swap/Mint): Large, rounded-lg, px-6 py-3
- Secondary: Outlined or ghost style
- Destructive (Burn): Red accent, confirmation required
- Icon buttons: p-2, rounded-lg for utility actions

### NFT Gallery
**Grid Layout**: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
- Card per NFT with image placeholder
- Token ID and mint details
- Floor value indicator
- Hover state reveals actions (stake, burn)

### Modals & Overlays
**Transaction Modal**: Centered overlay, max-w-md
- Transaction preview
- Fee breakdown
- Confirm/Cancel actions

**Wallet Connection**: List of provider options
- Icon + name pattern
- Hover state for selection

---

## Images

**Hero Section**: Not applicable for dashboard app

**NFT Placeholders**: Use gradient backgrounds or abstract geometric patterns via CSS for unminted/loading NFTs

**Token Icons**: Display actual token logos when available, fallback to colored circles with initials

**Illustrations**: For empty states (no NFTs, no transactions) - use simple, friendly illustrations or icons with explanatory text

---

## Interaction Patterns

**Wallet Connection Flow**:
1. Prominent "Connect Wallet" CTA when disconnected
2. Network check and switch prompt if on wrong chain
3. Persistent connection status indicator

**Transaction Flow**:
1. Input validation in real-time
2. Preview modal with all details
3. Pending state with spinner
4. Success/error toast notification
5. Transaction hash link to block explorer

**Loading States**:
- Skeleton screens for data-heavy components
- Spinners for action confirmations
- Shimmer effect for loading cards

**Animations**: Minimal and purposeful
- Smooth transitions for modal/drawer open/close (200-300ms)
- Number count-ups for balance updates
- Pulse effect for pending transactions
- NO distracting background animations

---

## Accessibility
- Semantic HTML throughout
- ARIA labels for wallet addresses and transaction hashes
- Keyboard navigation for all interactive elements
- Focus indicators visible and distinct
- Screen reader announcements for transaction confirmations