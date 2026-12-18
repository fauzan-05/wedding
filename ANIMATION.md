# ക്ഷണക്കത്തിന്റെ പ്രവർത്തനം

[Envelope.tsx](src/components/Envelope.tsx) തുറക്കുമ്പോൾ സ്ക്രീൻ മുഴുവൻ ഒരു HTML ബട്ടൺ കാണിക്കും. സീലിലോ പുറത്തോ തൊട്ടാൽ കവർ തുറക്കും. കീബോർഡിൽ Enter അല്ലെങ്കിൽ Space ഉപയോഗിക്കാം. സംഗീതവും പ്ലേബാക്ക് നിയന്ത്രണങ്ങളും ഇല്ല.

[envelope.css](src/components/envelope.css) പേപ്പർ മടക്കുകൾക്ക് clip-path, സീലിന് SVG മോതിരങ്ങളും ഗ്രേഡിയന്റും ഉപയോഗിക്കുന്നു. unfold ആനിമേഷൻ രണ്ടുവശങ്ങളെയും നീക്കുന്നു. ഏകദേശം മൂന്ന് സെക്കൻഡിൽ പേപ്പർ നീങ്ങിക്കഴിയുമ്പോൾ animationend വഴി ഡയലോഗ് അടയും. Reduce Motion ഉപയോഗിക്കുന്നവർക്ക് തൊട്ടാലുടൻ തുറക്കും.

[page.tsx](src/app/page.tsx) ലെ Portrait ഘടകത്തിന്റെ താഴെയുള്ള അമ്പ് തീയതി കാർഡിലേക്ക് പോകും. [DateReveal.tsx](src/components/DateReveal.tsx) കാർഡിന്റെ 55% സ്ക്രീനിൽ കാണുമ്പോൾ IntersectionObserver വഴി ആനിമേഷൻ ഒരിക്കൽ തുടങ്ങും. [invitation.css](src/app/invitation.css) ലെ CSS ആനിമേഷൻ SVG മാസ്കിൽ വരകൾ വരച്ച് 2.4 സെക്കൻഡിൽ തീയതി തെളിയിക്കും. സ്ക്രോൾ ചെയ്യുമ്പോൾ പിന്തുണയുള്ള ബ്രൗസറുകളിൽ CSS view timeline ഉപയോഗിച്ച് ചിത്രങ്ങൾ തിരിഞ്ഞുവരും. ഗാലറിയിലെ ചിത്രം തൊട്ടാൽ വലുതായി കാണാം. ചടങ്ങിന്റെ സമയത്തിൽ നിന്ന് കൗണ്ട്ഡൗണും Google Calendar ലിങ്കും ഉണ്ടാക്കുന്നു. ഭൂപടം വേദിയുടെ പേര് ഉപയോഗിച്ചാണ് തിരയുന്നത്. അവസാനത്തെ Replay invitation വഴി കവർ വീണ്ടും കാണാം.

പേരുകളും സമയവും ഫോട്ടോകളും [wedding.ts](src/config/wedding.ts) ൽ മാറ്റാം. നേരിട്ട് #venue പോലുള്ള ലിങ്ക് തുറക്കുമ്പോൾ കവർ ഒഴിവാകും.

## ചിത്രങ്ങൾ

നൽകിയ ഗാർഡൻ ഫോട്ടോ ഉപയോഗിച്ച് built-in imagegen വഴി സൃഷ്ടിച്ച ചിത്രം [blush.webp](public/blush.webp) ഫയലിലും അതിലെ പൂക്കൾ [roses.webp](public/roses.webp) ഫയലിലും സൂക്ഷിച്ചു. ഗാലറിയിൽ ഒറിജിനൽ ചിത്രങ്ങളാണ്. ഉപയോഗിച്ച പ്രോംപ്റ്റ് താഴെ കൊടുക്കുന്നു.

> Edit this provided garden portrait into a very tall 9:16 full bleed luxury wedding stationery background, no text, no graphic symbols. Keep the two children exactly as in the source, same faces looking straight at camera and standing side by side as in source, same formal clothing. Scale down the pair together to occupy only central 47 percent of width, with heads starting around 26 percent down the canvas and bodies fading into soft clouds at 55 percent down. Replace the garden completely with a dreamy blush pink cloudy sky bathed in soft peach light. Surround them with lush pale ivory and pink garden roses, small daisies and fine olive leaves along left and right edges at waist level like a heavenly floral meadow. Additional exquisite clusters of white and pale pink roses at both bottom corners. Entire lower middle from 56% to 90% is empty light ballet pink mist, wide blank space for overlaying names later. Soft luminous vintage editorial photography. No lettering or framing.

