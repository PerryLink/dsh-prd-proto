<div align="center">

# dsh-prd-proto

**DeepSeek Harness के लिए PRD इंटरैक्टिव वायरफ़्रेम और ट्रैकिंग-स्पेक गैप ऑडिटर प्लगइन: Markdown PRD फ़्लो पार्स करता है, ज़ीरो-CDN 4-स्टेट टॉगल और ट्रैकिंग इंस्पेक्टर वाला सिंगल-फ़ाइल HTML वायरफ़्रेम बनाता है और छूटे हुए या अनाथ इवेंट्स का निर्धारक ऑडिट करता है।**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | **हिन्दी** | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.3` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-prd-proto` (Cordis पंक्ति ID `perrylink-prd-proto`) प्रोडक्ट और डेटा टीमों के लिए Markdown PRD से पेज, कंट्रोल और ट्रांज़िशन निकालता है, ऑफ़लाइन सिंगल-फ़ाइल HTML वायरफ़्रेम बनाता है और `uninstrumented_controls` व `orphan_events` को निर्धारक रूप से चिह्नित करता है।

## त्वरित शुरुआत

1. अपने DSH वर्कस्पेस में प्लगइन इंस्टॉल करें:

```bash
dsh plugin --profile <name> add dsh-prd-proto
```

2. पुष्टि करें कि प्रोफ़ाइल में `perrylink-prd-proto` माउंट है:

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-prd-proto'
```

3. इंस्टॉल के बाद पहला प्रॉम्प्ट आज़माएँ:

> `./docs/checkout-prd.md` के पेज और बटन फ़्लो पार्स करें, 4-स्टेट टॉगल और ट्रैकिंग इंस्पेक्टर मोड वाला सिंगल-फ़ाइल App वायरफ़्रेम बनाएँ, फिर ट्रैकिंग स्पेक जनरेट कर छूटे हुए इवेंट्स का ऑडिट करें।

अनइंस्टॉल करने के लिए `dsh plugin --profile <name> remove dsh-prd-proto` चलाएँ।

## मुख्य क्षमताएँ

- **संरचित PRD फ़्लो पार्सिंग**: Markdown PRD से स्क्रीन, बटन, फ़ॉर्म, सूची कंट्रोल और नेविगेशन निकालता है।
- **4-स्टेट वायरफ़्रेम + ट्रैकिंग इंस्पेक्टर**: सामान्य, खाली, लोडिंग और त्रुटि स्थितियों के साथ क्लिक करने योग्य इवेंट ओवरले।
- **मल्टी-व्यूपोर्ट प्रीसेट**: बिना ब्राउज़र ड्राइवर या Figma प्लगइन के Web, मिनी-प्रोग्राम और मोबाइल App लेआउट।
- **निर्धारक ट्रैकिंग गैप ऑडिट**: कंट्रोल सेट और ट्रैकिंग टेबल की तुलना कर छूटे और अनाथ इवेंट पहचानता है।

## कमांड, टूल्स और UI

यह प्लगइन 4 मुख्य टूल पंजीकृत करता है:

| टूल नाम | जोखिम | उद्देश्य |
| :--- | :--- | :--- |
| `prd_parse_flows` | R0 (केवल पठन) | Markdown PRD से स्क्रीन, कंट्रोल और ट्रांज़िशन निकालता है |
| `prd_render_wireframe` | R1 (लोकल लेखन) | ज़ीरो-CDN 4-स्टेट और ट्रैकिंग इंस्पेक्टर वाला सिंगल-फ़ाइल HTML बनाता है |
| `prd_generate_tracking_spec` | R0 (केवल पठन) | मानकीकृत ट्रैकिंग इवेंट और पैरामीटर टेबल जनरेट करता है |
| `prd_audit_tracking_gaps` | R0 (केवल पठन) | `uninstrumented_controls` और `orphan_events` की निर्धारक जांच करता है |

## कॉन्फ़िगरेशन

किसी अतिरिक्त कॉन्फ़िगरेशन कुंजी की आवश्यकता नहीं है। `cordis.patch.yml` इसे स्वचालित रूप से माउंट करता है:

```yaml
- insert:
    - id: perrylink-prd-proto
      name: 'dsh-prd-proto'
```

## सुरक्षा सीमाएँ और संगतता

- **दोहरी गोपनीयता सीमा**: निष्पादन अलगाव `Plugin Local-Only` है (आउटपुट HTML भी ज़ीरो-CDN ऑफ़लाइन है); एंड-टू-एंड सीमा `Egress: Unknown (Host-Managed)` है।
- **दायरा**: यह लो-फ़िडेलिटी रिव्यू प्रोटोटाइप के लिए है, Figma का विकल्प नहीं; `.docx` फ़ाइलों को पहले `dsh-ingest` से बदलें।
- **संगतता**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`; Node.js `^24.22.3 || >=26.13.1`; शून्य नेटिव निर्भरता।

## विकास और लाइसेंस

```bash
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) लाइसेंस के तहत जारी।
