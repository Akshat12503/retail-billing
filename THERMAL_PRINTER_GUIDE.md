# 🖨️ Thermal Printer Integration Guide

Complete guide for connecting Bluetooth thermal receipt printers to your Retail Billing PWA.

---

## Supported Printers

### Common 58mm Thermal Printers
- **Zebra ZQ520** (mobile)
- **Sunmi T2 mini** (Android POS terminal)
- **Star mC Print2** (Bluetooth)
- **Epson TM-M30** (mobile)
- **Xprinter XP-365B** (budget option)
- **CSN-A1** (very affordable)

### Common 80mm Thermal Printers
- **Zebra ZD420**
- **Star mC Print3**
- **Epson TM-T82**

**Note:** Most 58mm printers work great with mobile phones. 80mm printers are typically for countertops.

---

## Setup Process

### Step 1: Pair Printer via Bluetooth (Device Level)

#### Android:
1. Settings → Bluetooth
2. Turn Bluetooth **ON**
3. Look for your printer in "Available devices"
4. Tap to pair
5. Enter PIN (usually **0000** or **1234**)
6. Status shows "Connected"

#### iOS/iPad:
1. Settings → Bluetooth
2. Turn Bluetooth **ON**
3. Put printer in pairing mode (hold power button)
4. Printer appears in "Other Devices"
5. Tap to pair
6. Confirm on printer display if prompted

#### Windows/Mac:
1. Settings → Bluetooth & devices
2. Turn Bluetooth **ON**
3. Look for printer in list
4. Click "Pair"
5. Enter PIN if needed

**✅ After pairing, printer stays connected automatically.**

---

## Step 2: Print a Test Receipt

### Using the App:

1. **Add items to cart** in the billing interface
2. Click **Print Receipt** button
3. Browser opens **Print dialog**
4. Select your printer from dropdown:
   - Look for your printer **name** (e.g., "Zebra ZQ520")
5. Under **Destination**, select **Change**
6. Find your **Bluetooth printer** in list
7. Click **Print**

### Print Dialog Settings:

| Setting | Value |
|---------|-------|
| Destination | Your Printer Name |
| Paper size | Custom 58mm × Auto |
| Margins | None |
| Scale | 100% |
| Background graphics | OFF |
| Color | Black & white |

---

## Step 3: Verify Receipt Format

### Receipt Should Display:

```
╔══════════════════════════════╗
║       RECEIPT                ║
║  Date: 19/06/2026           ║
║  Time: 14:35:42             ║
║  Customer: John Doe         ║
╠══════════════════════════════╣
║ S.No | Item | Qty | Price   ║
║  1   | Pipes| 5kg | ₹500.00 ║
║  2   | Wire | 10m | ₹200.00 ║
╠══════════════════════════════╣
║ GRAND TOTAL: ₹700.00        ║
╚══════════════════════════════╝
```

**Key Points:**
- Text is **sharp and black** (58mm width)
- No graphics or colors
- Line separators use dashes
- Amounts are **right-aligned**
- **Clear, monospace font**

If receipt looks good → Printer is ready! ✅

---

## Printer-Specific Notes

### Zebra ZQ520

**Pairing:**
- Power on printer
- Hold **Pause** button 3 seconds until light blinks
- Pair from device

**Printing:**
- Auto-detects Chrome print requests
- Select "ZQ520" from printer list
- Works with 58mm paper rolls

**Troubleshooting:**
```
Printer not printing?
→ Restart printer (power off/on)
→ Clear paper jam (open top cover)
→ Check battery level (might be low)
```

### Sunmi T2 mini

**Pairing:**
- Built into Android POS terminal
- Open app → Printer auto-detects
- No manual pairing needed

**Printing:**
- Select "Sunmi Printer" from app
- Direct USB print (no Bluetooth needed)
- 58mm/80mm adjustable

### Star mC Print2

**Pairing:**
- Hold **Function** button until LED blinks blue
- Pair as "Star_Printer"
- Enter PIN: **0000**

**Printing:**
- Works with iOS and Android
- Star Print App (optional but helpful)
- 58mm standard

---

## Troubleshooting

### Printer Not Appearing in Print Dialog

**Solution 1: Check Pairing**
```
Android: Settings → Bluetooth → Check if connected
iOS: Settings → Bluetooth → Look for checkmark
```

**Solution 2: Restart Printer**
- Turn off printer
- Wait 10 seconds
- Turn on again
- Retry printing

**Solution 3: Clear Browser Cache**
```
Chrome: Ctrl+Shift+Delete → Clear browsing data
Restart browser and try again
```

### Prints Are Faded/Light

**Solution:**
1. Clean printer head with alcohol wipe
2. Check paper quality (use thermal paper, not regular)
3. Adjust printer darkness setting (printer menu)

### Prints Cut Off at Edges

**Solution:**
1. In Print Dialog → Paper size: **58mm Custom**
2. Margins: **None** on all sides
3. Scaling: **100%** (no shrinking)
4. Uncheck "Background graphics"

### Prints Blank or Garbled

**Solution:**
1. Paper installed correctly (feed direction)
2. Printer firmware updated (Zebra, Star websites)
3. Try another browser (Chrome > Firefox > Safari)
4. Reset print spooler:
   - Windows: Services → Print Spooler → Restart
   - Mac: System Preferences → Printers → Delete & re-add

---

## Mobile-Specific Tips

### Android (Chrome)
- ✅ Best printer support
- Service Worker caching works great
- Bluetooth pairing most reliable

**Pro Tip:**
```
Developer Menu (DevTools):
USB Debugging → Print Dialog shows more printer options
```

### iPhone/iPad (Safari)
- ✅ Bluetooth pairing easy
- AirPrint support (if available)
- App runs smoothly

**Pro Tip:**
```
Safari Settings → Check "Allow access to" Bluetooth
```

---

## Receipt Customization

### Modify Receipt Header

In `index.html`, find this function:
```javascript
generateReceiptHTML() {
    const date = new Date();
    const customerName = document.getElementById('customerName').value || 'Walk-in';
    // Customize text here...
}
```

**Common Changes:**

Add your business name:
```javascript
<div class="receipt-header">
    <div class="receipt-title">YOUR BUSINESS NAME</div>
    <div class="receipt-info">Address: 123 Main St</div>
    <div class="receipt-info">Phone: +91-XXXXXXXXXX</div>
</div>
```

Change rupee symbol (₹) to other currency:
```javascript
// Replace ₹ with $ or € or other symbol
total += total.toFixed(2).replace('₹', '$');
```

### Adjust Paper Width

If using 80mm printer, modify CSS:
```css
.receipt {
    max-width: 80mm; /* was 58mm */
}
```

---

## Print Quality Best Practices

### Paper Selection
- **Recommended:** 80 GSM thermal paper rolls
- **Size:** 58mm × 40mm to 58mm × 100mm
- **Avoid:** Regular A4 paper (won't work)

### Printer Maintenance
| Task | Frequency |
|------|-----------|
| Clean head | Weekly |
| Replace paper | As needed |
| Check battery | Daily |
| Firmware update | Monthly |

### Optimal Print Settings
```
DPI: 203 DPI (standard)
Darkness: 50-70% (adjust if faded)
Speed: 100mm/sec (fastest safe)
Font: Monospace (Courier New)
Size: 9-11pt (readable)
```

---

## Advanced: WebUSB Printing (Chrome Only)

If Bluetooth won't work, try USB direct connection:

```html
<!-- Add this to enable USB printing -->
<script>
async function printViaUSB() {
    if (!('usb' in navigator)) {
        alert('USB printing not supported');
        return;
    }
    
    try {
        const device = await navigator.usb.requestDevice({
            filters: [{ vendorId: 0x0a5f }] // Zebra
        });
        
        await device.open();
        // Send print data...
        await device.close();
    } catch (error) {
        console.error('USB error:', error);
    }
}
</script>
```

**Note:** Requires HTTPS and Chrome 61+

---

## Performance Tips

### For High-Volume Printing
1. **Queue prints** (don't print every second)
2. **Single-page receipts** (avoid multi-page batches)
3. **Close print dialog** after each print
4. **Restart printer** every 500 prints (thermal head cooling)

### Printer Placement
- Keep within **10 meters** of Bluetooth device
- Avoid metal surfaces (block signals)
- Keep away from microwave ovens
- Adequate ventilation (prevents overheating)

---

## Testing Checklist

- [ ] Printer paired successfully
- [ ] Print dialog shows printer name
- [ ] Test receipt prints clearly
- [ ] Text is black and crisp
- [ ] Receipt width fits 58mm paper
- [ ] No cut-off at edges
- [ ] Amount calculation correct
- [ ] Date/time displays correctly
- [ ] Items list formatting good
- [ ] Grand total is bold and prominent

---

## Common Printer Models Quick Setup

### Xprinter XP-365B (Budget ~₹3,000)
```
Power: Hold 3 sec until blue light blinks
Pair: Search "Xprinter" in Bluetooth
Paper: 58mm roll (standard)
Print: Select "Xprinter_XXXXX"
```

### Sunmi V2 Pro (Android Terminal)
```
Already paired (built-in)
Select "Sunmi Printer" in app
Works via USB
58mm/80mm adjustable
```

### Star mC Print3 (Premium)
```
Pair: Hold Func 2 sec, enter 0000
Works: iOS + Android
Paper: 58mm or 80mm
Warranty: 2 years
```

---

## Still Having Issues?

### Contact Printer Manufacturer Support:
- **Zebra:** support.zebra.com
- **Star Micronics:** www.starmicronics.com
- **Sunmi:** support.sunmi.com

### Or try:
1. Update Chrome/Safari browser
2. Clear browser cache entirely
3. Restart phone/tablet
4. Re-pair printer from scratch
5. Test with another phone (isolate issue)

---

**You're ready to print! 🖨️✅**
