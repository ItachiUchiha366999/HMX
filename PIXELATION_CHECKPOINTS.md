# Pixelation Effect Checkpoints

This file contains saved states of the pixelation effect for easy restoration in future sessions.

## Checkpoint: PIXEL1
**Description**: Simple retro pixelation with 3.6 pixel size, instant toggle on hover
**Backup File**: `PIXEL1_BACKUP.tsx`
**Features**:
- Simple canvas scaling approach
- Pixel size: 3.6 (reduced intensity)
- Instant pixelation on hover
- No animation, just toggle effect
- Performance optimized

**To restore**: Copy contents from `PIXEL1_BACKUP.tsx` to `components/PixelationEffect.tsx`

## Checkpoint: PIXEL2 (Current)
**Description**: Smooth diagonal transition pixelation from top-left to bottom-right
**Features**:
- Diagonal sweep animation from top-left corner to bottom-right corner
- Pixel size: 3.6 (same as PIXEL1)
- Animation timing: 800ms hover in, 400ms hover out
- Uses requestAnimationFrame for smooth 60fps animation
- Mathematical diagonal mask using distance = x + y
- Canvas clipping for performance optimization

**Key Implementation Details**:
```typescript
// Animation state
const [transitionProgress, setTransitionProgress] = useState(0)
const animationRef = useRef<number>()

// Diagonal sweep calculation
const diagonal = canvas.width + canvas.height
const currentDiagonal = diagonal * transitionProgress

// Mask creation
for (let x = 0; x <= canvas.width; x += 1) {
  for (let y = 0; y <= canvas.height; y += 1) {
    const distance = x + y
    if (distance <= currentDiagonal) {
      ctx.rect(x, y, 1, 1)
    }
  }
}
```

## Team Character Integration
**File**: `components/TeamCharacterCard.tsx`
**Image Sources**:
- KURO character (ID 7): `/images/KURO.png`
- Other characters: `https://picsum.photos/400/500?random=${member.id}`

**Hover State Management**:
```typescript
const [isPixelating, setIsPixelating] = useState(false)

<PixelationEffect
  imageSrc={member.id === 7 ? "/images/KURO.png" : `https://picsum.photos/400/500?random=${member.id}`}
  alt={member.nickname}
  className="w-full h-full"
  isHovering={isPixelating}
  onHover={() => setIsPixelating(true)}
  onLeave={() => setIsPixelating(false)}
/>
```

## Reference Images
- **PIXELTEMP.jpg**: Reference image showing desired retro pixelation quality
- Located at: `public/images/PIXELTEMP.jpg`
- Shows classic 8-bit aesthetic with distinct square pixels

## Code Words for Quick Restoration
- **"PIXEL1"**: Restore simple instant pixelation (from PIXEL1_BACKUP.tsx)
- **"PIXEL2"**: Current diagonal transition version

## Performance Notes
- Each checkpoint uses different performance optimization strategies
- PIXEL1: Simple toggle, minimal CPU usage
- PIXEL2: Animation-based, uses requestAnimationFrame, more CPU intensive but smooth

## Usage Instructions
1. To restore any checkpoint, copy the appropriate backup file to `components/PixelationEffect.tsx`
2. Ensure the corresponding state management is maintained in `TeamCharacterCard.tsx`
3. Test hover functionality on team member images
4. Verify performance on lower-end devices if needed