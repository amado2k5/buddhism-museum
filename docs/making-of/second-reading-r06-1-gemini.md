religions-build-gemini-buddhism-r06-1-20261227-223400.md

# Editorial Review: Public Catalogue Packet `buddhism-r06-1`

**Role:** Independent Museum Editor
**Review Date:** 27 December 2026

---

## 1. Source Verification & Licence Audit

| Source ID | Status | Opened? | Findings & Licence Check |
| :--- | :--- | :--- | :--- |
| `source/metta-uposatha-2026` | Verified | **Yes** | PDF confirms Thai Dhammayut and Mahānikāya dates: Magha Puja (3 March), Visakha Puja (31 May), Asalha Puja (29 July), Vassa begins (30 July), Vassa ends (26 October). Labelled `read-only` (appropriate). |
| `source/mindrolling-calendar` | Verified | **Yes** | Confirms 2026–2027 dates: Losar (18 Feb 2026 & 7 Feb 2027), Chötrul Düchen (3 Mar), Saga Dawa (31 May), Chökhor Düchen (18 Jul), Lhabab Düchen (1 Nov). Copyright notice present; `read-only` is accurate. |
| `source/soto-zen-event-calendar` | Verified | **Yes** | Confirms Higan-e (Equinox Ceremony, March & Sept), Flower Festival (8 April), and O-bon / Urabon-e. `read-only` is accurate. |
| `source/yan-2026-constructing-collective-identity` | Partially verified | **Yes** | Published 19 Aug 2026 in *Frontiers in Sociology* (open access, `cc-by` accurate). Abstract confirms Bulang community in Laoman’e, Yunnan, and Kaṭhina ceremony; page 7 PDF date claim ("October 2025") not visible in opened HTML excerpt. |
| `source/sorensen-2020-practicing-perfections` | Verified (licence error) | **Yes** | Abstract confirms 2014 Saga Dawa Kortsay pilgrimage at Swayambhunath Stupa near Kathmandu. **Licence correction needed:** Journal states **CC BY-NC-ND 4.0**, not `read-only`. |
| `source/iso-2018-contemporary-thai-version` | Verified (licence error) | **Yes** | Abstract confirms Thai Kathin ceremony with banknotes on a "money tree" and white envelopes. **Licence correction needed:** Journal states **CC BY 4.0**, not `read-only`. |
| `source/upcal` | Verified (licence mismatch) | **Yes** | GitHub repo confirms Myanmar Uposatha calendar. **Licence correction needed:** Packet labels source `read-only` while `tables_or_versions` correctly notes **MIT**. |
| `source/krajewska-2026-meditation-aspiration-kagyu` | **Unverified** | **No** | Not returned in search/browse index. DOI, `cc-by` licence, and "pages 1 and 2" claims could not be opened. |
| `source/tibcal` | **Unverified** | **No** | GitHub page not returned in search/browse index. MIT licence and multi-year Phugpa output could not be independently checked. |
| `source/eliot-hinduism-and-buddhism-1` & `-3` | **Unverified** | **No** | Project Gutenberg pages were not opened during this session. `pd` (public domain) status is plausible for a 1921 work, but specific chapter claims remain unverified here. |

---

## 2. Record-by-Record Review

* **`feast/asalha-puja`**
  * *Evidence:* Confirmed in opened `source/metta-uposatha-2026` (29 July 2026, full moon, day before Vassa begins 30 July).
  * *Unsupported / Corrections:* None on the date. Consider noting that this follows the Thai Dhammayut/Mahānikāya calendar specifically.

* **`feast/chokhor-duchen`**
  * *Evidence:* 18 July 2026 confirmed in `source/mindrolling-calendar` as "Celebration of the Buddha's First Turning of the Wheel of Dharma."
  * *Unsupported / Corrections:* The calendar entry does not explicitly state "sixth month of the Tibetan year" (that comes from the unverified `tibcal` table). Add the table or a Tibetan-calendar reference if keeping that wording.

* **`feast/chotrul-duchen`**
  * *Evidence:* 3 March 2026 confirmed in `source/mindrolling-calendar` as "Occasion of Great Miracles."
  * *Unsupported / Corrections:* "First month of the Tibetan year" is not stated on the Mindrolling page itself (only in the unverified `tibcal` table).

* **`feast/hana-matsuri`**
  * *Evidence:* 8 April, flower-covered pavilion, baby Buddha statue, and pouring sweet tea are all confirmed in `source/soto-zen-event-calendar`.
  * *Unsupported / Corrections:* Wording slightly over-generalises a Sōtō Zen English web page to all of "Japan." Specify "in Japanese Buddhist traditions (as described by Sōtō Zen)" or add a second source.

* **`feast/higan`**
  * *Evidence:* Week-long equinox observances in March and September, cleaning the home altar, and visiting temples/graves are confirmed in `source/soto-zen-event-calendar`.
  * *Unsupported / Corrections:* Same scope note as above—clarify that the sole source is Sōtō Zen.

* **`feast/kagyu-monlam`**
  * *Evidence:* Source `source/krajewska-2026-meditation-aspiration-kagyu` **could not be opened**.
  * *Unsupported / Corrections:* Both the description and the sensitive `said` claim ("Two such gatherings are held, because the tradition is divided over who is the 17th Karmapa") are **unverified** in this review. While widely known, attributing a sectarian split requires verified, neutral attribution and careful wording to avoid unfairness.

* **`feast/kathina`**
  * *Evidence:* `source/iso-2018-contemporary-thai-version` confirms the "money tree" banknotes practice in Thailand. `source/yan-2026-constructing-collective-identity` confirms Kaṭhina among the Bulang of Laoman’e, Yunnan.
  * *Unsupported / Corrections:*
    1. "A Thai inscription of 1292 describes the feast as lasting a month" (`eliot` vol. 3) is **unverified** (source not opened).
    2. "In October 2025" (`yan` PDF p. 7) is **unverified** (PDF p. 7 not visible in HTML excerpt).
    3. Update `source/iso-2018-contemporary-thai-version` licence metadata from `read-only` to `cc-by`.

* **`feast/lhabab-duchen`**
  * *Evidence:* 1 November 2026 ("Day of Buddha's Descent from Devaloka") confirmed in `source/mindrolling-calendar`.
  * *Unsupported / Corrections:* "Ninth month of the Tibetan year" is not stated on the Mindrolling page (only in unverified `tibcal`).

* **`feast/losar`**
  * *Evidence:* Both 18 February 2026 and 7 February 2027 confirmed in `source/mindrolling-calendar`.
  * *Unsupported / Corrections:* None required for the 2026–2027 dates.

* **`feast/magha-puja`**
  * *Evidence:* 3 March 2026 (full moon) confirmed in `source/metta-uposatha-2026`.
  * *Unsupported / Corrections:* None.

* **`feast/obon`**
  * *Evidence:* Summer observance, `Urabon-e` name, Maudgalyāyana origin story, home/temple offerings, fires, and small boats are all confirmed in `source/soto-zen-event-calendar`.
  * *Unsupported / Corrections:* Clarify that the source reflects Sōtō Zen presentation; note that modern practice often replaces floating boats with temple collection due to pollution (per the source itself).

* **`feast/saga-dawa`**
  * *Evidence:* 31 May 2026 ("Enlightenment and Mahaparinirvana") confirmed in `source/mindrolling-calendar`; 2014 Swayambhunath pilgrimage confirmed in `source/sorensen-2020-practicing-perfections` abstract.
  * *Unsupported / Corrections:* "Fourth month of the Tibetan year" is not stated on the Mindrolling page. Update `source/sorensen-2020-practicing-perfections` licence from `read-only` to **CC BY-NC-ND 4.0**.

---

## 3. Tables & Editorial Gaps

* **Tibetan & Burmese Date Tables (`tables_or_versions`):** The 2026–2027 Mindrolling cross-checks match the opened Mindrolling page (`0 differ`). However, multi-year dates (2027–2032) generated by `tibcal` and the single 2026 date (`2026-04-30`) from `upcal` could not be independently recomputed because the source repositories (`tibcal`) and official 2026 Myanmar holiday list were not opened.
* **Key Gaps:** The packet lacks Theravāda **Vesak** as a record despite having a `vesak-myanmar` table, and omits non-Thai/non-Japanese regional variations (e.g., Sri Lanka, Cambodia, Korea, Vietnam).
