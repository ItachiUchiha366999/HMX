# DEVELOPMENT GUIDELINES

## ⚠️ CRITICAL: READ BEFORE MAKING ANY CHANGES ⚠️

This document outlines **STRICTLY PROTECTED** elements and change protocols for the Hanumatrix website. **Violation of these guidelines can break core functionality.**

## 🚫 PROTECTED ELEMENTS - DO NOT MODIFY WITHOUT EXPLICIT USER REQUEST

### 1. StarfieldBackground Component
**File**: `components/StarfieldBackground.tsx`

**PROTECTED PROPERTIES:**
- `zIndex: -10` - Must remain behind all content
- `opacity: 0.8` - Starfield visibility level
- `fixed inset-0` positioning - Full viewport coverage
- `pointer-events-none` - Must not interfere with interactions
- Three.js renderer settings (`setClearColor`, `setSize`, etc.)

**NEVER CHANGE:** Opacity, z-index, positioning, or Three.js configurations

### 2. Global Background System
**File**: `app/globals.css`

**PROTECTED CSS:**
```css
html {
  background: #000000; /* NEVER change to transparent */
}

body {
  background: #000000; /* Foundational black layer */
}

.bg-black {
  background: transparent !important; /* Allows sections to show starfield */
}
```

**CRITICAL ARCHITECTURE:**
1. **Foundation Layer**: `html/body` with solid black `#000000`
2. **Starfield Layer**: `StarfieldBackground` at `z-index: -10`
3. **Content Layer**: All sections with transparent backgrounds

### 3. Section Background Transparency
**PROTECTED SECTIONS:**
- `HeroSection` - Must have transparent background
- `ServicesCarousel` - Must have transparent background
- `TeamCharacterSection` - Must have transparent background
- `ContactSection` - Must have transparent background

**RULE**: All main content sections MUST maintain transparent backgrounds to show starfield

### 4. SciFi UI Scope Limitation
**File**: `components/SciFiUI.tsx`

**PROTECTED POSITIONING:**
- `position: absolute` (NOT fixed)
- Contained within `HeroSection` only
- Must NOT appear in Services, Team, or Contact sections

## ✅ CHANGE PROTOCOLS

### Before Making Any Background/Visual Changes:

1. **Check Impact on Protected Elements**
   - Will this affect starfield visibility?
   - Does this change global background architecture?
   - Will sections still show starfield through transparency?

2. **Test Across All Sections**
   - Hero Section: SciFi UI visible, starfield background
   - Services Section: Starfield visible, no SciFi UI
   - Team Section: Starfield visible, no SciFi UI, no global progress dots
   - Contact Section: Monochrome circles with starfield background

3. **Verify Z-Index Hierarchy**
   - Starfield: `z-index: -10`
   - Content sections: `z-index: 0` or higher
   - UI overlays: `z-index: 50+`

### Mandatory Testing Checklist:

- [ ] Starfield visible in all sections
- [ ] No transparency overlay artifacts
- [ ] Smooth section transitions
- [ ] SciFi UI only in Hero section
- [ ] Contact section circles work properly
- [ ] No global UI element bleed between sections
- [ ] Responsive behavior maintained

## 🔧 BACKGROUND ARCHITECTURE DOCUMENTATION

### Correct Layering System:
```
Top Layer:    Content (HeroSection, ServicesCarousel, etc.) - z-index: 0+
              ↓ (transparent backgrounds)
Middle Layer: StarfieldBackground - z-index: -10
              ↓ (Three.js starfield with black clearColor)
Bottom Layer: HTML/Body - background: #000000 (foundation)
```

### Why This Architecture:
1. **Solid Black Foundation**: Prevents transparency artifacts
2. **Starfield Layer**: Provides animated background for all sections
3. **Transparent Sections**: Allow starfield to show through while maintaining content visibility

## 📋 ROLLBACK PROCEDURES

If changes break the background system:

1. **Immediate Fix - globals.css**:
   ```css
   html, body { background: #000000; }
   .bg-black { background: transparent !important; }
   ```

2. **Verify StarfieldBackground.tsx**:
   ```tsx
   style={{ zIndex: -10, opacity: 0.8 }}
   className="fixed inset-0 w-full h-full pointer-events-none"
   ```

3. **Check Section Backgrounds**:
   All main sections should have `bg-transparent` or no background specified

## ⚡ QUICK REFERENCE

**NEVER TOUCH WITHOUT PERMISSION:**
- Starfield opacity/z-index/positioning
- Global html/body background colors
- Section transparency settings
- SciFi UI positioning scope

**ALWAYS TEST:**
- All four sections (Hero, Services, Team, Contact)
- Starfield visibility
- Transparency overlay issues
- Cross-section UI bleed

**EMERGENCY RESTORATION:**
If website shows transparency overlays or missing starfield, restore:
1. Global black backgrounds in `globals.css`
2. StarfieldBackground z-index to -10
3. Section backgrounds to transparent

---

**Remember: The starfield is the visual foundation of the entire website. Protect it at all costs.**