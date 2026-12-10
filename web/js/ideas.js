/* My Creator Desk — Content ideas: realistic problem statements for creator content.
 * Free and offline: a hand-written knowledge base of everyday Indian moments (freshers, shaadi season, monsoon commute…)
 * and the product problems that show up in them. The brand's product, its benefit, the audience and the month
 * decide which combinations are shown. No AI service, no cost, works forever. */
'use strict';

/* ---------- moments: when the problem actually hurts ---------- */
// when: the scene, short: for hooks, aud: who lives it, m: months it fits (empty = any time)
var MOMENTS = {
  freshers:     {when: 'Your freshers party is tomorrow', short: 'freshers', aud: ['students'], m: [7, 8, 9]},
  fest:         {when: 'Your college fest starts this weekend', short: 'the college fest', aud: ['students'], m: [1, 2, 3, 9, 10, 11]},
  farewell:     {when: 'It’s your college farewell on Friday', short: 'farewell', aud: ['students'], m: [2, 3, 4, 5]},
  exams:        {when: 'Exams start next week and you’re studying till 2 am', short: 'exam week', aud: ['students'], m: [2, 3, 4, 11, 12]},
  placement:    {when: 'Your first placement interview is tomorrow morning', short: 'placement day', aud: ['students'], m: [8, 9, 10, 11, 12, 1]},
  hostel:       {when: 'You’re in a hostel with a shared bathroom and no time', short: 'hostel life', aud: ['students'], m: []},
  firstjob:     {when: 'It’s your first week at a new job', short: 'first week at work', aud: ['pros'], m: [6, 7, 8, 1]},
  presentation: {when: 'You’re presenting to your manager’s manager at 11 am', short: 'the big presentation', aud: ['pros'], m: []},
  videocall:    {when: 'You have back-to-back video calls all day', short: 'call day', aud: ['pros'], m: []},
  commute:      {when: 'You do a one-hour metro and auto commute every day', short: 'the daily commute', aud: ['pros', 'students'], m: []},
  local:        {when: 'You take the crowded local train in peak summer', short: 'the local train', aud: ['pros', 'students'], m: [3, 4, 5, 6]},
  shaadi_guest: {when: 'You have three back-to-back weddings in the family this month', short: 'shaadi season', aud: ['all'], m: [10, 11, 12, 1, 2]},
  sangeet:      {when: 'You’re dancing at your cousin’s sangeet tonight', short: 'the sangeet', aud: ['all'], m: [10, 11, 12, 1, 2]},
  haldi:        {when: 'It’s your best friend’s haldi tomorrow and everyone will be clicking photos', short: 'the haldi', aud: ['all'], m: [10, 11, 12, 1, 2]},
  bride:        {when: 'Your own wedding is 30 days away', short: 'your wedding', aud: ['women', 'men'], m: [9, 10, 11, 12, 1, 2]},
  diwali:       {when: 'Diwali is next week: cleaning, guests and card parties', short: 'Diwali', aud: ['all'], m: [10, 11]},
  holi:         {when: 'Holi is on Monday and you’ll be out in the sun all day', short: 'Holi', aud: ['all'], m: [2, 3]},
  garba:        {when: 'You’re doing garba every night of Navratri', short: 'Navratri nights', aud: ['all'], m: [9, 10]},
  rakhi:        {when: 'Raksha Bandhan is this weekend and the whole family is coming', short: 'Rakhi', aud: ['all'], m: [8]},
  nye:          {when: 'You’re going out for New Year’s Eve', short: 'NYE', aud: ['students', 'pros'], m: [12, 1]},
  goa:          {when: 'Your Goa trip with friends is in four days', short: 'the Goa trip', aud: ['students', 'pros', 'travel'], m: [10, 11, 12, 1, 2, 3]},
  beach:        {when: 'You’re finally taking that beach holiday', short: 'the beach holiday', aud: ['all', 'travel'], m: [3, 4, 5, 6, 10, 11, 12]},
  roadtrip:     {when: 'You’re on a 10-hour road trip to the hills', short: 'the road trip', aud: ['all', 'travel'], m: [4, 5, 6, 10, 12]},
  summer:       {when: 'It’s 44°C outside and you still have to step out', short: 'peak summer', aud: ['all'], m: [4, 5, 6]},
  monsoon:      {when: 'It’s monsoon and it has rained every day this week', short: 'monsoon', aud: ['all'], m: [6, 7, 8, 9]},
  winter:       {when: 'It’s peak winter and the heater has been on all night', short: 'winter', aud: ['all'], m: [12, 1, 2]},
  firstdate:    {when: 'You have a first date this Saturday', short: 'the first date', aud: ['students', 'pros', 'women', 'men'], m: []},
  relatives:    {when: 'Relatives are coming over and someone will definitely comment', short: 'the family function', aud: ['all'], m: []},
  photos:       {when: 'Your friends are planning a photoshoot for everyone’s Instagram', short: 'the photoshoot', aud: ['students', 'women', 'men'], m: []},
  gym:          {when: 'You just started going to the gym in the mornings', short: 'gym mornings', aud: ['fitness', 'pros', 'students'], m: [1, 2, 4, 7]},
  match:        {when: 'You’re at the stadium for an IPL match in the afternoon sun', short: 'the match', aud: ['students', 'pros', 'men'], m: [3, 4, 5]},
  newmom:       {when: 'You’re a new mom running on three hours of sleep', short: 'new-mom life', aud: ['parents', 'women'], m: []},
  schoolrush:   {when: 'It’s the 7 am school-morning rush with two kids', short: 'school mornings', aud: ['parents', 'homemakers'], m: [4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2, 3]},
  guests:       {when: 'Guests are arriving in an hour', short: 'surprise guests', aud: ['homemakers', 'all'], m: []},
  sunday:       {when: 'It’s Sunday and you don’t want to spend it cleaning', short: 'Sunday', aud: ['homemakers', 'pros'], m: []},
  monthend:     {when: 'It’s the 25th and your salary is still five days away', short: 'month-end', aud: ['pros', 'students'], m: []},
  sale:         {when: 'The big festive sale starts at midnight', short: 'the sale', aud: ['all'], m: [9, 10, 11]}
};

/* ---------- categories and the problems a product can solve ---------- */
// detect: words in the product that point to this category. claims: what to keep honest (ASCI, FSSAI, SEBI…)
// pains: [match (words that make this pain specific to the product), want, pain, fix, outcome, question hook, visual proof, moments]
var CATS = {
  bodycare: {label: 'Body care', detect: /body|de-?tan|tan\b|underarm|elbow|knee|strawberry|body ?(lotion|wash|scrub|polish|butter|oil)|bodywash|exfoliat|bath/i,
    claims: 'Don’t use “fair”, “fairness” or “whitening”. Say “reduces the look of tan” or “evens out skin tone”, don’t promise permanent results, and keep any before/after unedited, in the same light (ASCI).',
    pains: [
      [/tan|de-?tan|polish|scrub|exfol/i, 'wear that sleeveless top', 'your arms still show a sharp tan line from summer', 'helps lift the tan', 'walk in without hiding your arms', 'Tan lines ruining your sleeveless plans', 'Arm tan line before vs after a week, same light, no filter', ['freshers', 'goa', 'shaadi_guest', 'farewell', 'nye', 'beach']],
      [/tan|de-?tan|feet|foot/i, 'wear those open sandals', 'your feet have that sandal-strap tan', 'helps fade the strap marks', 'wear any footwear without thinking twice', 'Is your sandal tan showing more than your sandals', 'Close-up of the strap tan line on feet, then the same shot a week later', ['shaadi_guest', 'goa', 'beach', 'haldi']],
      [/acne|bha|salicylic|back|body ?wash|clarif/i, 'wear the backless blouse you bought', 'your back keeps breaking out', 'helps clear body breakouts', 'actually wear the outfit you planned', 'Back acne deciding your outfit for you', 'Mirror shot of the back, then the backless blouse on the day', ['shaadi_guest', 'sangeet', 'bride', 'garba']],
      [/elbow|knee|rough|dry|lotion|butter|moistur/i, 'wear a short-sleeved kurta', 'your elbows and knees look rough and dark', 'softens rough, dry patches', 'stop tugging your sleeves down in photos', 'Do your elbows look older than you', 'Touch test of the elbow on day 1 vs day 7', ['relatives', 'shaadi_guest', 'photos', 'firstdate']],
      [/strawberry|leg|shave|ingrown|razor|bump/i, 'wear shorts or a skirt', 'you’ve got dots on your legs (strawberry legs) after shaving', 'helps smooth the skin after shaving', 'wear shorts without worrying', 'Strawberry legs after every shave', 'Close-up of the legs in daylight, then the outfit reveal', ['goa', 'beach', 'summer', 'firstdate']],
      [/underarm|deo|sleeveless/i, 'raise your hand to wave or dance freely', 'you’re conscious of your darker underarms', 'helps even out underarm skin', 'dance with your arms up', 'Arms down all night because of your underarms', 'Dance shot with arms up, before and after', ['sangeet', 'garba', 'nye', 'freshers']],
      [/dry|winter|lotion|butter|oil|moistur/i, 'wear a dark outfit', 'your skin turns white and flaky by evening', 'keeps skin moisturised all day', 'look fresh till the last photo', 'Ashy, flaky legs by 5 pm', 'Scratch test on the arm at 5 pm with and without the product', ['winter', 'shaadi_guest', 'relatives']]
    ]},
  skincare: {label: 'Skincare (face)', detect: /face|serum|cleanser|face ?wash|moistur|toner|niacinamide|vitamin c|retinol|spf|sunscreen|acne|pimple|spot|pigment|dark circle|under ?eye|glow|skin/i,
    claims: 'No “fair”, “whitening” or medical claims (“cures acne”). Say “helps reduce the look of”, show real skin with texture, and keep before/after unedited (ASCI).',
    pains: [
      [/acne|pimple|spot|salicylic|bha|clarif|tea tree/i, 'look your best in photos', 'a big pimple showed up overnight', 'helps calm breakouts', 'show up without hiding behind your hair', 'Why does a pimple always show up the night before', 'Mirror check at night, then the morning-of shot', ['placement', 'firstdate', 'farewell', 'haldi', 'presentation']],
      [/glow|vitamin c|bright|dull|radian/i, 'look fresh on camera', 'your skin looks dull and tired', 'brings back a healthy glow', 'skip the heavy makeup', 'Does your skin look as tired as you feel', 'Front-camera shot in natural light, then the same light after a week', ['videocall', 'exams', 'firstjob', 'relatives']],
      [/pigment|dark spot|mark|niacinamide|alpha arbutin|even/i, 'go out without foundation', 'old acne marks still show', 'helps fade the look of dark spots', 'feel okay going bare-faced', 'Pimple gone, mark still there', 'Same angle, same light, weekly photos of one mark', ['photos', 'firstdate', 'goa']],
      [/under ?eye|dark circle|eye cream|caffeine/i, 'look awake', 'your dark circles make you look exhausted', 'helps brighten under-eyes', 'stop hearing “tired ho kya?”', 'Everyone keeps asking if you slept', 'Close-up of under-eyes at 9 am, day 1 vs day 14', ['exams', 'videocall', 'newmom', 'presentation']],
      [/oil|mattif|gel|clay|pore/i, 'look fresh till evening', 'your face turns into an oil slick by 2 pm', 'keeps shine under control', 'take a selfie at 6 pm without blotting', 'Oily face by lunchtime', 'Tissue blot test at 2 pm, with and without', ['commute', 'local', 'summer', 'fest']],
      [/sun|spf|sunscreen|uv/i, 'enjoy the day outdoors', 'you come back with a tanned, burnt face', 'protects skin from sun and tan', 'come back without a mask of tan', 'Sunscreen once in the morning is not enough', 'Reapplying on the go: in the car, at the match', ['holi', 'match', 'goa', 'beach', 'summer']],
      [/dry|hydrat|hyaluronic|barrier|ceramide|moistur/i, 'have makeup sit smoothly', 'your face is dry and flaky', 'hydrates and repairs the skin barrier', 'get makeup to sit smoothly', 'Makeup looking cakey on dry patches', 'Foundation on dry skin vs prepped skin, side by side', ['winter', 'shaadi_guest', 'bride']]
    ]},
  haircare: {label: 'Haircare', detect: /hair|shampoo|conditioner|scalp|dandruff|frizz|serum|keratin|hair ?oil|mask|grey|gray/i,
    claims: 'No “regrows hair” or medical claims unless tested and proven. Results take weeks, so don’t show a 3-day “transformation”.',
    pains: [
      [/fall|loss|strength|root|onion|biotin|growth/i, 'feel confident about your hair', 'you see a clump of hair in the shower drain', 'helps reduce hair fall from breakage', 'stop counting strands on your comb', 'How many hairs did you lose this morning', 'Comb test after washing, week 1 vs week 6', ['exams', 'hostel', 'newmom', 'bride']],
      [/dandruff|flake|scalp|itch|anti-?dandruff/i, 'wear your black outfit', 'white flakes keep showing on your shoulders', 'helps clear dandruff', 'wear dark colours without checking your shoulders', 'Dandruff on your black blazer', 'Close-up of shoulders on a dark top, before and after', ['presentation', 'placement', 'firstdate', 'winter']],
      [/frizz|smooth|serum|keratin|humid/i, 'keep the hairstyle you did', 'your hair frizzes up the moment you step outside', 'tames frizz in humidity', 'keep the look till the last photo', 'Did your blow-dry survive the humidity', 'Same hairstyle at 7 pm vs 11 pm', ['monsoon', 'sangeet', 'shaadi_guest', 'goa']],
      [/oil|volume|dry shampoo|greasy|scalp/i, 'skip the hair wash today', 'your hair looks greasy on day 2', 'keeps hair fresh for longer', 'go another day without a wash', 'Day-2 hair looking like day 5', 'Root close-up on day 2 with and without', ['hostel', 'commute', 'gym', 'exams']],
      [/grey|gray|colou?r|henna|dye/i, 'look like yourself in photos', 'grey strands are showing at the parting', 'covers greys at home', 'stop worrying about the parting in photos', 'Greys showing right where the camera looks', 'Parting close-up before and after one application', ['relatives', 'shaadi_guest', 'diwali']],
      [/heat|protect|damage|repair|mask|split/i, 'style your hair every day this week', 'your ends are getting dry and split from heat styling', 'protects and repairs heat-damaged hair', 'keep styling without the damage', 'Straightening every day and your ends show it', 'Ends close-up under light, then after a month', ['shaadi_guest', 'garba', 'farewell']]
    ]},
  makeup: {label: 'Makeup', detect: /makeup|lipstick|lip|kajal|kohl|liner|foundation|concealer|compact|primer|setting|blush|mascara|nail/i,
    claims: 'Show the real shade on real skin tones and in daylight. Claims like “24-hour wear” need test proof.',
    pains: [
      [/setting|primer|long ?wear|matte|foundation|compact/i, 'look fresh in the last photo of the night', 'your makeup melts and patches by the third hour', 'keeps makeup in place for hours', 'look as fresh at 11 pm as at 7 pm', 'Makeup at 7 pm vs 11 pm: be honest', 'Same face at 7 pm and 11 pm, no touch-ups', ['shaadi_guest', 'sangeet', 'garba', 'farewell', 'summer']],
      [/lip|lipstick|transfer|liquid/i, 'eat and talk without checking a mirror', 'your lipstick ends up on the glass, the samosa and your teeth', 'stays put through food and drinks', 'stop running to the washroom to fix it', 'Where did your lipstick go after dinner', 'Kiss-the-glass test and a full meal, then a close-up', ['shaadi_guest', 'firstdate', 'nye', 'diwali']],
      [/kajal|kohl|liner|mascara|waterproof|smudge/i, 'keep your eyes defined all day', 'your kajal smudges into panda eyes by lunch', 'stays sharp without smudging', 'skip the tissue touch-ups', 'Panda eyes by lunchtime again', 'Kajal at 9 am vs 4 pm in the same light', ['commute', 'local', 'monsoon', 'exams', 'garba']],
      [/shade|concealer|foundation|tone|match/i, 'look natural in photos', 'your foundation looks grey or orange in the flash', 'matches Indian skin tones', 'stop looking like a different colour from your neck', 'Face one shade, neck another', 'Flash photo test: jawline swatch', ['shaadi_guest', 'photos', 'farewell']]
    ]},
  fragrance: {label: 'Fragrance and deodorant', detect: /perfume|fragrance|deo|deodorant|antiperspirant|body ?mist|attar|scent|sweat|odou?r/i,
    claims: 'Don’t make anyone the butt of a body-odour joke. Claims like “48-hour protection” need test proof.',
    pains: [
      [/deo|antiperspirant|sweat|odou?r|fresh/i, 'feel confident standing close to people', 'you’re already sweaty after the commute', 'keeps you fresh after the commute', 'walk into the meeting without worrying', 'How fresh do you smell after the metro', 'Stepping out of the metro, then hugging a friend', ['local', 'commute', 'presentation', 'firstjob', 'summer']],
      [/perfume|fragrance|long|lasting|edp|attar/i, 'smell good all evening', 'your perfume is gone before you reach the venue', 'lasts through the evening', 'still smell good at the end of the night', 'Perfume gone by the time you arrive', 'Spray at 7 pm, then a friend smell-tests at 11 pm', ['firstdate', 'shaadi_guest', 'nye', 'sangeet']],
      [/sweat|gym|sport|active|antiperspirant/i, 'work out without worrying', 'you leave sweat patches and a smell in the gym', 'controls sweat during workouts', 'focus on the workout, not your T-shirt', 'Sweat patches before the warm-up ends', 'Grey T-shirt after the workout, with and without', ['gym', 'match', 'summer']]
    ]},
  oral: {label: 'Oral care', detect: /tooth|teeth|toothpaste|mouth ?wash|breath|whiten|brush|floss|gum|dental|oral/i,
    claims: 'Whitening and “sensitivity relief” claims need proof. No medical claims; suggest seeing a dentist for real problems.',
    pains: [
      [/breath|mouth ?wash|fresh|mint/i, 'talk up close without worrying', 'you had onion-garlic food at lunch', 'keeps breath fresh for hours', 'lean in and talk without covering your mouth', 'Had chole bhature and now you have a meeting', 'Lunch, then a quick rinse in the office washroom', ['firstdate', 'presentation', 'firstjob', 'sangeet']],
      [/whiten|white|stain|yellow|bright/i, 'smile wide in photos', 'your teeth look yellow from chai and coffee', 'helps lift chai and coffee stains', 'smile without closing your lips', 'Five cups of chai a day and your smile shows it', 'Smile close-up in daylight, week 1 vs week 4', ['photos', 'bride', 'farewell', 'shaadi_guest']],
      [/sensitiv|enamel|cold/i, 'enjoy cold drinks and ice cream', 'a sharp pain hits every time you sip something cold', 'helps relieve sensitivity', 'order the ice cream without wincing', 'Do you chew ice cream on one side', 'The wince on a cold sip, and the second try later', ['summer', 'goa', 'nye']]
    ]},
  grooming: {label: 'Men’s grooming', detect: /beard|shav|razor|trimmer|men|moustache|after ?shave|face ?wash for men|charcoal/i,
    claims: 'No “guaranteed beard growth” claims. Keep any growth demo honest and over weeks.',
    pains: [
      [/beard|growth|patch|oil/i, 'look sharp in photos', 'your beard grows in patches', 'helps your beard look fuller and neater', 'stop hiding the patchy side', 'Patchy beard deciding your best angle', 'Same angle, week 1 vs week 6', ['placement', 'firstdate', 'bride', 'photos']],
      [/shav|razor|bump|after ?shave|sensitive/i, 'look clean-shaven for the interview', 'shaving leaves bumps and red cuts', 'gives a smooth shave without irritation', 'walk in clean-shaven without rash', 'Razor bumps right before the interview', 'Jawline close-up after shaving, with and without', ['placement', 'presentation', 'firstjob', 'bride']],
      [/oil|charcoal|face ?wash|mattif|clean/i, 'look fresh at the evening plan', 'your face is oily and dull after the bike ride', 'removes oil and dirt', 'look fresh after the commute', 'Bike ride, then a face full of oil', 'Helmet off, then the washroom freshen-up', ['commute', 'summer', 'firstdate']],
      [/itch|soft|conditioner|wash|beard/i, 'keep the beard you’re growing', 'your beard itches and feels rough', 'keeps the beard soft and itch-free', 'stop scratching in meetings', 'Beard itch in the middle of a meeting', 'Scratching on a video call, then the routine', ['videocall', 'winter', 'presentation']]
    ]},
  nutrition: {label: 'Nutrition and supplements', detect: /protein|whey|supplement|vitamin|multivitamin|creatine|electrolyte|pre-?workout|gummies|collagen|omega|shake/i,
    claims: 'No disease or “guaranteed muscle/weight loss” claims (FSSAI and ASCI). Say who it suits and that it supports a diet, not replaces it.',
    pains: [
      [/protein|whey|plant|veg/i, 'hit your protein target', 'you’re vegetarian and your meals are mostly roti, rice and dal', 'adds an easy protein boost', 'hit your protein without five paneer meals', 'Vegetarian and stuck at 40 g of protein a day', 'A day of usual meals with a protein count overlay, then with the shake', ['gym', 'hostel', 'firstjob']],
      [/energy|pre-?workout|electrolyte|hydrat/i, 'finish the workout strong', 'you run out of energy halfway', 'keeps energy and hydration up', 'finish the last set', 'Tired before the last set', 'Last set with and without, plus heart-rate overlay', ['gym', 'summer', 'match']],
      [/vitamin|multi|immun|iron|b12|d3/i, 'get through the day without a crash', 'you feel tired by 4 pm every day', 'helps fill everyday nutrient gaps', 'feel like yourself all day', 'Always tired, no matter how much you sleep', 'The 4 pm slump at the desk, then a better week', ['firstjob', 'exams', 'newmom', 'winter']],
      [/collagen|skin|hair|biotin|gummies/i, 'feel good about your skin and hair', 'your skin and hair look tired after a stressful month', 'supports skin and hair from inside', 'keep a routine that takes 10 seconds', 'Skincare outside, nothing inside', 'Morning routine with one simple step added', ['exams', 'bride', 'winter']]
    ]},
  food: {label: 'Food and beverages', detect: /snack|food|meal|instant|noodle|oats|muesli|granola|cereal|coffee|tea|chai|juice|drink|beverage|chocolate|biscuit|cookie|millet|makhana|nut|ready ?to|sauce|masala|ghee|milk/i,
    claims: 'Health claims (“healthy”, “high protein”, “sugar-free”) must match the label (FSSAI). Show the real pack and real portion.',
    pains: [
      [/instant|ready|meal|noodle|quick|cook|minute/i, 'eat a proper dinner', 'it’s 11 pm and you have zero energy to cook', 'is ready in minutes', 'have a real meal instead of skipping dinner', 'Skipping dinner because cooking feels impossible', 'Tired walk-in, 5-minute cook, first bite', ['hostel', 'exams', 'firstjob', 'newmom']],
      [/snack|makhana|nut|millet|protein bar|chips|healthy/i, 'snack without guilt', 'the 4 pm hunger always ends in a samosa or chips', 'is a better 4 pm snack', 'stop the daily office junk run', '4 pm hunger winning every single day', 'Office drawer reveal: old snacks out, this in', ['commute', 'firstjob', 'exams', 'gym']],
      [/coffee|tea|chai|energy|cold brew/i, 'stay sharp through the afternoon', 'you hit a wall right after lunch', 'gives a clean afternoon pick-me-up', 'get through the post-lunch slump', 'Post-lunch slump at your desk', 'The 3 pm yawn, the cup, the productive hour', ['presentation', 'exams', 'videocall', 'firstjob']],
      [/oats|muesli|granola|cereal|breakfast/i, 'eat breakfast before leaving', 'mornings are so rushed you skip breakfast', 'makes breakfast a 2-minute job', 'leave the house without an empty stomach', 'Skipping breakfast again', 'Morning-rush timer with breakfast made in 2 minutes', ['schoolrush', 'commute', 'gym', 'firstjob']],
      [/chocolate|dessert|sweet|sugar|mithai|cookie/i, 'enjoy a sweet treat', 'you want something sweet but feel guilty after', 'satisfies the craving', 'enjoy dessert without the guilt trip', 'The 10 pm sweet craving', 'Late-night fridge raid, swapped for this', ['diwali', 'exams', 'rakhi']]
    ]},
  fashion: {label: 'Fashion and accessories', detect: /dress|kurta|kurti|saree|lehenga|shirt|t-?shirt|jeans|trouser|outfit|wear|apparel|cloth|jacket|ethnic|co-?ord|bag|jewel|earring|watch|sunglass/i,
    claims: 'Show real fit on real bodies, list the size the creator wears, and keep colours true to the product.',
    pains: [
      [/ethnic|kurta|kurti|saree|lehenga|festive|wedding/i, 'look different at every function', 'you’ve already worn every festive outfit you own', 'gives you a fresh festive look', 'stop worrying about repeating outfits in photos', 'Outfit repeat at the third wedding of the month', 'Wardrobe panic, then three looks for three functions', ['shaadi_guest', 'diwali', 'rakhi', 'garba', 'sangeet']],
      [/comfort|cotton|linen|breath|summer|co-?ord/i, 'look put-together all day', 'you’re sweating through your clothes by noon', 'stays comfortable in the heat', 'stay comfortable and still look good', 'Looking good or feeling comfortable: why choose', 'Noon heat check: armpit and back after 4 hours', ['summer', 'commute', 'local', 'goa']],
      [/formal|office|shirt|trouser|blazer|work/i, 'look professional', 'your only formal shirt doesn’t fit well anymore', 'gives you a sharp, well-fitted look', 'walk in looking ready', 'Nothing to wear for the interview', 'Mirror check, change, the confident walk-in', ['placement', 'firstjob', 'presentation']],
      [/./, 'look like yourself in photos', 'you have nothing to wear and the plan is in two hours', 'makes styling quick', 'get ready in minutes', 'Nothing to wear, again', 'Get ready with me with the countdown on screen', ['firstdate', 'photos', 'nye', 'farewell']]
    ]},
  footwear: {label: 'Footwear', detect: /shoe|sneaker|sandal|heel|slipper|footwear|chappal|jutti|boot|insole/i,
    claims: 'Comfort claims should come from real wear (a full day, a full wedding), not a 5-minute try-on.',
    pains: [
      [/comfort|cushion|soft|heel|jutti|ethnic/i, 'dance all night', 'your new heels give you blisters by the second hour', 'stays comfortable for hours', 'dance through the baraat without pain', 'Heels off by 10 pm again', 'Hour-by-hour feet check at a wedding', ['sangeet', 'shaadi_guest', 'garba', 'farewell']],
      [/walk|run|sneaker|sport|cushion/i, 'stay on your feet all day', 'your feet hurt after a day of walking', 'supports your feet on long days', 'finish the day without aching feet', 'Feet aching by the end of the trip', 'Step-count overlay through a full day out', ['goa', 'roadtrip', 'fest', 'commute']],
      [/water|rain|monsoon|crocs|resist|grip/i, 'reach work with dry feet', 'your shoes get soaked and smelly in the rain', 'handles rain and puddles', 'stop carrying a spare pair', 'Wet shoes, wet socks, whole day ruined', 'Puddle walk, then the dry-feet reveal', ['monsoon', 'commute', 'local']]
    ]},
  audio: {label: 'Audio and wearables', detect: /earbud|earphone|headphone|tws|neckband|speaker|smart ?watch|band|tracker|anc|audio/i,
    claims: 'Battery and noise-cancelling claims should match the spec sheet. Show real-world tests.',
    pains: [
      [/anc|noise|call|mic|enc/i, 'take calls on the go', 'the other person can’t hear you over the traffic', 'cuts out background noise', 'take the call from the auto without shouting', 'Can you hear me now', 'Call from a busy road: they reply “sounds clear”', ['commute', 'local', 'videocall', 'firstjob']],
      [/battery|playback|hour|charge/i, 'listen through the whole journey', 'your earbuds die halfway', 'lasts the whole journey', 'stop rationing battery', 'Earbuds dead before the trip ends', 'Battery % overlay through a full travel day', ['roadtrip', 'goa', 'commute']],
      [/sport|fit|secure|sweat|ipx|watch|tracker|band/i, 'work out without fiddling with gear', 'your earbuds keep falling out', 'stays in place during workouts', 'focus on the workout', 'Pausing your run to pick up your earbuds', 'Jump-rope test and a sprint', ['gym', 'match']]
    ]},
  home: {label: 'Home, kitchen and cleaning', detect: /clean|detergent|dishwash|floor|stain|kitchen|cookware|pan|appliance|mop|vacuum|air ?fresh|pest|repell|mosquito|organi[sz]|storage|home/i,
    claims: 'Germ-kill or “99.9%” claims need lab proof. Show a real home, not a studio set.',
    pains: [
      [/stain|detergent|wash|laundry/i, 'wear your favourite white kurta again', 'a haldi or chai stain won’t come out', 'lifts tough stains', 'save the outfit you love', 'Haldi stain on the white kurta', 'Stain close-up, one wash, the result in daylight', ['haldi', 'holi', 'diwali']],
      [/clean|floor|mop|dishwash|grease|kitchen|vacuum/i, 'enjoy your Sunday', 'cleaning the kitchen takes half the day', 'cuts cleaning time', 'get the Sunday back', 'Your whole Sunday gone in cleaning', 'Time-lapse with a timer: old way vs new way', ['sunday', 'diwali', 'guests']],
      [/fresh|odou?r|smell|air/i, 'have guests over', 'the house smells of yesterday’s tadka', 'keeps the home smelling fresh', 'welcome guests without opening every window', 'Guests in 10 minutes and the house smells of tadka', 'Doorbell, quick fix, guest says “what’s that nice smell?”', ['guests', 'relatives', 'monsoon']],
      [/pest|mosquito|repell|cockroach/i, 'sleep through the night', 'mosquitoes keep you up all night', 'keeps mosquitoes away', 'sleep without the buzzing', 'The 2 am mosquito hunt', 'Night-time scene, then a peaceful morning', ['monsoon', 'exams', 'newmom']],
      [/cook|pan|kadai|appliance|air ?fryer|mixer|cooker/i, 'cook something good fast', 'cooking for the family takes forever', 'makes everyday cooking faster', 'get dinner on the table in time', 'Dinner rush with hungry kids', 'Clock-on-screen cook with the full meal reveal', ['schoolrush', 'guests', 'diwali']]
    ]},
  finance: {label: 'Finance and fintech', detect: /upi|wallet|pay|credit|card|loan|invest|mutual|sip|stock|trading|saving|insurance|bank|finance|money|gold|tax/i,
    claims: 'No guaranteed returns. Add “investments are subject to market risks” where it applies and follow SEBI/RBI ad rules. Show real app screens with dummy data.',
    pains: [
      [/save|saving|sip|invest|mutual|gold/i, 'have money left at month-end', 'your salary vanishes by the 20th', 'puts saving on autopilot', 'save before you spend', 'Salary credited on the 1st, gone by the 20th', 'Calendar-page flip from the 1st to the 25th with the balance', ['monthend', 'firstjob', 'goa', 'diwali', 'sale', 'bride']],
      [/split|upi|pay|wallet/i, 'enjoy the trip', 'nobody remembers who paid for what on the trip', 'makes splitting and paying easy', 'settle up without awkward reminders', 'The trip ended, the “who owes whom” fight didn’t', 'Group-chat chaos, then one clean settle-up', ['goa', 'roadtrip', 'nye']],
      [/credit|card|score|loan|emi/i, 'buy what you planned in the sale', 'you’re not sure how no-cost EMI or your credit score really work', 'makes credit simple and transparent', 'buy smart without surprises', 'No-cost EMI, but is it really no-cost', 'Sale cart, then the breakdown explained in 30 seconds', ['sale', 'diwali', 'firstjob']],
      [/insurance|health|term|cover/i, 'stop worrying about the what-ifs', 'one hospital bill could wipe out your savings', 'protects you and your family', 'sleep easy about emergencies', 'Do you know what a hospital bill costs now', 'Real-life scenario explained with simple numbers', ['firstjob', 'newmom', 'bride']]
    ]},
  education: {label: 'Education and careers', detect: /course|learn|class|tutor|coaching|exam|prep|upsc|neet|jee|cat|english|speak|coding|skill|certif|edtech|interview|resume/i,
    claims: 'No “guaranteed job” or “100% selection” claims without proof (ASCI). Show the real platform.',
    pains: [
      [/english|speak|communicat|interview/i, 'answer confidently', 'you freeze when the interviewer switches to English', 'builds speaking confidence step by step', 'answer without freezing', '“Tell me about yourself” and your mind goes blank', 'Mock interview, the freeze, then a confident retake', ['placement', 'firstjob']],
      [/coding|dsa|tech|develop|data|placement/i, 'clear the coding round', 'you can solve problems but panic in the timed test', 'gives structured, timed practice', 'walk into the test prepared', 'Coding round tomorrow and DSA still scares you', 'Timer-on-screen practice session', ['placement', 'exams']],
      [/exam|prep|test|upsc|neet|jee|cat|notes|revision/i, 'finish revision on time', 'there’s too much syllabus and too little time', 'gives a clear, short revision plan', 'go into the exam feeling ready', 'Ten days left and half the syllabus untouched', 'Study-desk time-lapse with a plan checklist ticking off', ['exams']],
      [/resume|cv|linkedin|career|job/i, 'get interview calls', 'you’ve applied to 50 jobs and heard nothing back', 'helps you stand out to recruiters', 'start getting replies', '50 applications, zero calls', 'Inbox before and after fixing the resume', ['firstjob', 'placement', 'monthend']]
    ]},
  travel: {label: 'Travel', detect: /travel|trip|hotel|stay|flight|bus|train|booking|luggage|bag|trolley|holiday|tour|visa|homestay/i,
    claims: 'Prices and offers must be real and dated. Show actual rooms and places, not stock footage.',
    pains: [
      [/book|flight|hotel|stay|deal|price/i, 'go on the trip you planned', 'last-minute prices have doubled', 'helps you find better prices', 'book the trip without overpaying', 'Plan made, prices doubled', 'Two screens: the expensive search vs the deal found', ['goa', 'nye', 'roadtrip', 'beach']],
      [/luggage|bag|trolley|backpack|pack/i, 'travel light and organised', 'your bag bursts at the zip on the way back', 'packs more without the mess', 'come back with all the shopping', 'Your bag on the return trip', 'Packing time-lapse: everything fits', ['goa', 'shaadi_guest', 'roadtrip']],
      [/homestay|stay|resort|experience|tour/i, 'have a trip you’ll actually remember', 'every trip feels like the same crowded spots', 'finds stays and plans worth the trip', 'come back with real stories', 'Same crowded places, same photos', 'Crowded viewpoint vs the quiet place you found', ['roadtrip', 'goa', 'beach']]
    ]},
  baby: {label: 'Baby and mom care', detect: /baby|diaper|infant|kid|child|toddler|mom|mother|maternity|feeding|wipes/i,
    claims: 'No medical advice. Say “consult your paediatrician” where health is involved, and follow baby-product ad rules.',
    pains: [
      [/diaper|rash|wipes|cream/i, 'get a full night’s sleep', 'diaper rash keeps the baby up at night', 'keeps baby’s skin dry and comfortable', 'have a calm night', '3 am crying and you don’t know why', 'Night-time scene, then a peaceful morning', ['newmom', 'winter', 'roadtrip']],
      [/food|cereal|snack|kid|picky|tiffin/i, 'pack a tiffin that comes back empty', 'your kid brings the lunchbox back full every day', 'is something kids actually eat', 'stop the daily tiffin fight', 'The tiffin came back full again', 'Tiffin reveal: full on day 1, empty with this', ['schoolrush']],
      [/mom|mother|maternity|self ?care|nursing/i, 'take ten minutes for yourself', 'you haven’t done anything for yourself in weeks', 'makes self-care quick', 'feel like yourself again', 'When did you last do something for yourself', 'Baby asleep, the 10-minute routine', ['newmom']]
    ]},
  wellness: {label: 'Wellness and period care', detect: /period|pad|tampon|cup|menstru|cramp|sleep|melatonin|stress|ayurved|herbal|wellness|gut|digest|detox|tea for/i,
    claims: 'No cure or medical claims. Period content should be matter-of-fact, never shaming. Add “consult a doctor” for health issues.',
    pains: [
      [/period|pad|tampon|cup|leak|menstru/i, 'sit through the day without worrying', 'you keep checking for leaks during a three-hour exam', 'gives leak-free protection for long hours', 'focus on the exam, not on your clothes', 'Checking your chair every time you stand up', 'Three-hour exam, standing up without the worry', ['exams', 'presentation', 'roadtrip', 'garba']],
      [/cramp|pain|heat|relief|patch/i, 'get through the workday', 'cramps hit right before a meeting', 'helps ease period discomfort', 'keep going without curling up', 'Period cramps don’t care about your meeting', 'Office desk scene, then getting on with the day', ['presentation', 'firstjob', 'commute']],
      [/sleep|melatonin|calm|stress|relax/i, 'get proper sleep before the big day', 'you’re staring at the ceiling at 2 am', 'helps you wind down', 'wake up fresh', '2 am and still awake before a big day', 'Night routine with the clock on screen', ['placement', 'exams', 'presentation', 'bride']],
      [/gut|digest|bloat|acid|ayurved|herbal/i, 'enjoy the festive food', 'heavy food leaves you bloated and uncomfortable', 'supports easy digestion', 'enjoy the feast without regret', 'Shaadi food on day 1, regret on day 2', 'Buffet plate, then the post-meal routine', ['shaadi_guest', 'diwali', 'rakhi']]
    ]},
  pet: {label: 'Pet care', detect: /pet|dog|puppy|cat|kitten|groom|kibble|litter/i,
    claims: 'Health claims for pets need vet backing. Show real pets and real reactions.',
    pains: [
      [/groom|shampoo|smell|odou?r|brush|hair/i, 'cuddle your pet without the smell', 'your dog smells even after a bath', 'keeps your pet clean and fresh', 'enjoy the cuddles', 'Love your dog, not the smell', 'Sniff test before and after', ['guests', 'monsoon', 'relatives']],
      [/food|kibble|treat|nutrition/i, 'see your pet excited for meals', 'your pet sniffs the bowl and walks away', 'is food your pet actually likes', 'stop the mealtime drama', 'Your pet ignoring the food you paid for', 'Bowl down: the ignore vs the run-over', ['schoolrush', 'sunday']]
    ]}
};

CATS.other = {label: 'Something else', detect: /^\b$/, claims: 'Only claim what the product can prove, show it working for real, and avoid exaggerated results.', pains: []};

var AUDIENCES = [['all', 'Everyone'], ['students', 'College students'], ['pros', 'Working professionals'], ['women', 'Women'], ['men', 'Men'], ['parents', 'Parents'], ['homemakers', 'Homemakers'], ['fitness', 'Fitness lovers'], ['travel', 'Travellers']];
var FORMATS = {
  visual: ['Before/after (same light, no filter)', 'Get ready with me (GRWM)', 'Day-in-my-life with a result check'],
  story:  ['POV skit', 'Relatable skit with a friend', 'Storytime to camera']
};
var MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

var IDEAS = {seed: 1, last: null, form: null};
function ideaRng(seed){ return function(){ seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; }
function cap1(t){ t = String(t || '').trim(); return t.charAt(0).toUpperCase() + t.slice(1); }
function stripDot(t){ return String(t || '').trim().replace(/[.!\s]+$/, ''); }

// “Earbuds cuts out noise” → “Earbuds cut out noise”: match the verb to a plural product name.
function pluralProduct(t){ var w = String(t || '').trim().split(/\s+/).pop().toLowerCase(); return /[a-z]s$/.test(w) && !/(ss|us|is|ous|ics)$/.test(w); }
function plainVerb(t){ return String(t).replace(/^(\S+)/, function(v){ if (v === 'is') return 'are'; if (/ies$/.test(v)) return v.slice(0, -3) + 'y'; if (/(ches|shes|xes|sses)$/.test(v)) return v.slice(0, -2); return /s$/.test(v) ? v.slice(0, -1) : v; }); }
function youVoice(t){ return String(t).replace(/\b(I am|I'm|I’m)\b/gi, 'you’re').replace(/\bI\b/g, 'you').replace(/\bmy\b/gi, 'your').replace(/\bme\b/gi, 'you').replace(/\bmine\b/gi, 'yours'); }
function detectCategory(text){
  var best = null, bestN = 0;
  Object.keys(CATS).forEach(function(k){ var m = String(text).match(new RegExp(CATS[k].detect.source, 'gi')); var n = m ? m.length : 0; if (n > bestN) { best = k; bestN = n; } });
  return best;
}
function seasonNote(month){
  var ms = Object.keys(MOMENTS).filter(function(k){ var m = MOMENTS[k].m; return m.length && m.indexOf(month) >= 0 && m.length <= 6; }).map(function(k){ return MOMENTS[k].short; });
  return ms.slice(0, 4).join(', ');
}

/* The generator: score every (problem, moment) pair, then pick the best distinct ones. */
function generateIdeas(f){
  var cat = CATS[f.cat]; if (!cat) return [];
  var text = [f.product, f.benefit].join(' ');
  var month = f.month, rnd = ideaRng(IDEAS.seed * 7919 + text.length);
  var brandProduct = (f.brand ? f.brand + ' ' : '') + (f.product || 'this product');
  var pains = cat.pains.slice();
  if (f.problem) pains.unshift([/./, 'feel at your best', youVoice(stripDot(f.problem)).replace(/^./, function(c){ return c.toLowerCase(); }), f.benefit ? 'helps with that' : 'fixes that', 'get on with your day', cap1(stripDot(f.problem)), 'Show the problem as it really looks, then the product in one simple step', ['firstdate', 'relatives', 'presentation', 'photos', 'shaadi_guest', 'commute', 'summer', 'monsoon'], true]);
  var pairs = [];
  pains.forEach(function(p, pi){
    var specific = p[8] ? 3 : (p[0].source !== '.' && p[0].test(text)) ? 2 : 0;
    p[7].forEach(function(mk){
      var mo = MOMENTS[mk]; if (!mo) return;
      var audOk = f.aud === 'all' || mo.aud.indexOf('all') >= 0 || mo.aud.indexOf(f.aud) >= 0;
      if (!audOk) return;
      var inSeason = !mo.m.length ? 0.6 : mo.m.indexOf(month) >= 0 ? 1.5 : mo.m.indexOf(month % 12 + 1) >= 0 ? 1.1 : 0;
      var aud = f.aud !== 'all' && mo.aud.indexOf(f.aud) >= 0 ? 1 : 0;
      pairs.push({p: p, pi: pi, mk: mk, mo: mo, score: specific * 2 + inSeason + aud + rnd() * 1.2, specific: specific, inSeason: inSeason});
    });
  });
  pairs.sort(function(a, b){ return b.score - a.score; });
  // Problems that match the product come first (up to 3 moments each), then the rest of the category fills up to 8.
  var picked = [], perPain = {}, usedM = {};
  var take = function(x, cap){ if (picked.length >= 8 || (perPain[x.pi] || 0) >= cap || usedM[x.mk]) return; perPain[x.pi] = (perPain[x.pi] || 0) + 1; usedM[x.mk] = 1; picked.push(x); };
  var specPains = {}; pairs.forEach(function(x){ if (x.specific) specPains[x.pi] = 1; });
  var nSpec = Object.keys(specPains).length;
  // Only problems the product really matches, so we never put a claim on a product that doesn't make it.
  // If nothing matches, the whole category is shown, marked “check it fits your product”.
  // Round-robin across problems (best-scoring first), so the list mixes different problems instead of repeating one.
  var pool = nSpec ? pairs.filter(function(x){ return x.specific; }) : pairs;
  var order = []; pool.forEach(function(x){ if (order.indexOf(x.pi) < 0) order.push(x.pi); });
  for (var round = 0; round < 8 && picked.length < 8; round++) {
    var before = picked.length;
    order.forEach(function(pi){ if (picked.length >= 8) return; var nx = pool.find(function(x){ return x.pi === pi && !usedM[x.mk] && picked.indexOf(x) < 0; }); if (nx) take(nx, 8); });
    if (picked.length === before) break;
  }
  return picked.map(function(x, i){
    var p = x.p, mo = x.mo, fix = p[3] + (f.benefit ? ' (' + stripDot(f.benefit).replace(/^./, function(c){ return c.toLowerCase(); }) + ')' : '');
    var statement = mo.when + '. You want to ' + p[1] + ', but ' + p[2] + '. ' + brandProduct + ' ' + (pluralProduct(f.product) ? plainVerb(fix) : fix) + ', so you can ' + p[4] + '.';
    var visual = /before|after|test|close-up|check|swatch|reveal/i.test(p[6]);
    var fmts = visual ? FORMATS.visual : FORMATS.story;
    var hooks = [
      'POV: ' + mo.short + ' is ' + (/tomorrow|tonight/.test(mo.when) ? (mo.when.indexOf('tonight') >= 0 ? 'tonight' : 'tomorrow') : 'here') + ' and ' + p[2] + ' 😩',
      stripDot(p[5]) + '?',
      'Nobody warned me about this before ' + mo.short + '…',
      'If ' + p[2].replace(/^your /, 'your ') + ', watch this before ' + mo.short + '.'
    ];
    var hook = hooks[(i + IDEAS.seed) % hooks.length];
    return {
      title: cap1(mo.short) + ': ' + stripDot(p[5]).replace(/^./, function(c){ return c.toLowerCase(); }),
      statement: statement, hook: hook, format: fmts[(i + IDEAS.seed) % fmts.length],
      scene: p[6] + '. Open on the moment (' + mo.short + '), show the product in one simple step, end on the payoff: ' + p[4] + '.',
      cta: ideaCTA(f, i), season: x.inSeason >= 1.5 ? 'In season now' : x.inSeason >= 1 ? 'Coming up next month' : mo.m.length ? 'Plan for ' + mo.m.slice(0, 3).map(function(m){ return MONTH_NAMES[m - 1].slice(0, 3); }).join('/') : 'Works any time',
      fit: x.specific >= 2 ? 'Matches your product' : 'Check it fits your product'
    };
  });
}
function ideaCTA(f, i){
  var code = (String(f.brand || 'BRAND').replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 8) || 'BRAND') + '10';
  var list = ['Use code ' + code + ' for 10% off (link in bio)', 'Comment “' + (String(f.product || 'LINK').split(/\s+/).pop().replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 8) || 'LINK') + '” and I’ll DM you the link', 'Save this for ' + 'your next plan, and shop from the link in bio', 'Tag the friend who needs this before the weekend'];
  return list[i % list.length];
}

/* ---------- page ---------- */
function renderIdeas(){
  var f = IDEAS.form || {brand: '', product: '', benefit: '', problem: '', cat: '', aud: 'all', month: new Date().getMonth() + 1};
  var monthOpts = MONTH_NAMES.map(function(m, i){ return '<option value="' + (i + 1) + '"' + (f.month === i + 1 ? ' selected' : '') + '>' + m + '</option>'; }).join('');
  body(pageHead('Content ideas', 'Realistic problem statements creators can build a Reel around: a real moment, a real problem, and how your product fixes it. Built from everyday Indian situations, matched to your product, audience and month. Free, no AI service needed.') +
    '<form class="panel" id="idea-form" novalidate><div class="form cols-4">' +
      '<label class="field">Brand name<input id="if-brand" type="text" value="' + esc(f.brand) + '" placeholder="Glow Co"></label>' +
      '<label class="field" style="grid-column:span 2">Product<input id="if-product" type="text" value="' + esc(f.product) + '" placeholder="De-tan body polish"></label>' +
      '<label class="field">Category<select id="if-cat"><option value="">Detect from product</option>' + Object.keys(CATS).map(function(k){ return '<option value="' + k + '"' + (f.cat === k ? ' selected' : '') + '>' + esc(CATS[k].label) + '</option>'; }).join('') + '</select></label>' +
      '<label class="field" style="grid-column:span 2">What it does (optional)<input id="if-benefit" type="text" value="' + esc(f.benefit) + '" placeholder="removes tan in 15 minutes"></label>' +
      '<label class="field">Audience<select id="if-aud">' + AUDIENCES.map(function(a){ return '<option value="' + a[0] + '"' + (f.aud === a[0] ? ' selected' : '') + '>' + a[1] + '</option>'; }).join('') + '</select></label>' +
      '<label class="field">Campaign month<select id="if-month">' + monthOpts + '</select></label>' +
      '<label class="field" style="grid-column:1/-1">The customer’s problem, in your words (optional)<input id="if-problem" type="text" value="' + esc(f.problem) + '" placeholder="tan lines on arms after summer"></label>' +
    '</div><div class="btns"><button class="btn primary" type="submit">' + icon('spark', 16) + 'Get problem statements</button><span class="small muted" id="if-msg" role="status"></span></div></form>' +
    '<div id="idea-out"></div>');
  $('idea-form').onsubmit = function(e){ e.preventDefault(); IDEAS.seed = 1; runIdeas(); };
  if (IDEAS.last) showIdeas(IDEAS.last);
}
function readIdeaForm(){
  return {brand: $('if-brand').value.trim(), product: $('if-product').value.trim(), benefit: $('if-benefit').value.trim(), problem: $('if-problem').value.trim(),
    cat: $('if-cat').value, aud: $('if-aud').value, month: +$('if-month').value};
}
function runIdeas(){
  var f = readIdeaForm(); IDEAS.form = f;
  if (!f.product) { $('if-msg').textContent = 'Type the product first.'; $('if-product').focus(); return; }
  var cat = f.cat || detectCategory(f.product + ' ' + f.benefit + ' ' + f.problem);
  if (!cat && f.problem) cat = 'other';
  if (!cat) { $('if-msg').textContent = 'Couldn’t tell the category from the product name. Pick one from Category, or describe the customer’s problem below.'; $('if-cat').focus(); return; }
  f.catUsed = cat; $('if-msg').textContent = '';
  var list = generateIdeas(Object.assign({}, f, {cat: cat}));
  IDEAS.last = {f: f, list: list};
  showIdeas(IDEAS.last);
}
function showIdeas(res){
  var f = res.f, cat = CATS[f.catUsed], list = res.list, el = $('idea-out'); if (!el) return;
  if (!list.length) { el.innerHTML = '<div class="empty"><strong>No ideas for this audience yet</strong><span>Try “Everyone” as the audience, or describe the customer’s problem above.</span></div>'; return; }
  el.innerHTML = '<div class="sec-head"><div class="stack"><h2>' + list.length + ' problem statements for ' + esc((f.brand ? f.brand + ' ' : '') + f.product) + '</h2>' +
      '<p class="small muted">' + esc(cat.label) + (f.cat ? '' : ' (detected)') + ' · ' + esc(AUDIENCES.filter(function(a){ return a[0] === f.aud; })[0][1]) + ' · ' + MONTH_NAMES[f.month - 1] + (seasonNote(f.month) ? ': ' + esc(seasonNote(f.month)) : '') + '</p></div>' +
      '<div class="btns"><button class="btn sm" id="idea-more">' + icon('refresh', 16) + 'Show different ones</button><button class="btn sm primary" id="idea-copy">Copy as creator brief</button></div></div>' +
    '<div class="note gold"><span><strong>Keep it honest:</strong> ' + esc(cat.claims) + ' Paid posts need #ad or Instagram’s Paid partnership label (ASCI).</span></div>' +
    '<div class="idea-grid">' + list.map(function(x, i){
      return '<article class="panel tight idea"><div class="spread" style="align-items:center"><span class="chip ' + (x.season === 'In season now' ? 'good' : 'neutral') + '">' + esc(x.season) + '</span><span class="tiny muted">' + esc(x.fit) + '</span></div>' +
        '<h3 class="idea-t">' + esc(x.title) + '</h3><p class="idea-s">' + esc(x.statement) + '</p>' +
        '<dl class="idea-d"><dt>Hook (first 3 seconds)</dt><dd>' + esc(x.hook) + '</dd><dt>Format</dt><dd>' + esc(x.format) + '</dd><dt>Scene</dt><dd>' + esc(x.scene) + '</dd><dt>Call to action</dt><dd>' + esc(x.cta) + '</dd></dl>' +
        '<button class="btn sm" data-icopy="' + i + '" style="align-self:flex-start">Copy</button></article>';
    }).join('') + '</div>';
  $('idea-more').onclick = function(){ IDEAS.seed++; var f2 = Object.assign({}, res.f, {cat: res.f.catUsed}); res.list = generateIdeas(f2); showIdeas(res); };
  $('idea-copy').onclick = function(){ copyText(ideasBrief(res), this, 'Creator brief'); };
  qsa('[data-icopy]').forEach(function(b){ b.onclick = function(){ copyText(ideaText(list[+b.dataset.icopy]), b, 'Idea'); }; });
}
function ideaText(x){ return x.statement + '\nHook: ' + x.hook + '\nFormat: ' + x.format + '\nScene: ' + x.scene + '\nCTA: ' + x.cta; }
function ideasBrief(res){
  var f = res.f, cat = CATS[f.catUsed];
  return ['Creator brief: ' + (f.brand ? f.brand + ' ' : '') + f.product, f.benefit ? 'What it does: ' + f.benefit : '', 'Pick ONE of these problem statements and build the Reel around it:', '']
    .concat(res.list.map(function(x, i){ return (i + 1) + '. ' + ideaText(x); }).join('\n\n'))
    .concat(['', 'Rules: ' + cat.claims, 'Disclose with #ad or the Paid partnership label. Tag @' + (String(f.brand || 'brand').replace(/\s+/g, '').toLowerCase()) + ' and add the brand as a Collab.'])
    .filter(function(l){ return l !== null; }).join('\n');
}
