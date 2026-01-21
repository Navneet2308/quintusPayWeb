'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter_bootstrap.js": "bad6c9284aae409e968363e7ee4102a5",
"version.json": "1c005e4f24f8cf52e15d5c5b605e6836",
"index.html": "81c24c3aa9dc004eee1e08810f032a2c",
"/": "81c24c3aa9dc004eee1e08810f032a2c",
"main.dart.js": "db559a2e8c55a9a6212219f44c4d8d82",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"favicon.png": "6ad37032f79d5f0005e7d39d371793a0",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"manifest.json": "61f0787c3e3ae59cf632d75f3b2dc7ae",
"assets/NOTICES": "8cc5e6fa1ff71ae0461f36f05583a935",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/AssetManifest.bin.json": "b0be4e7d062cdedb20de9d2a73e04eec",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/fluttertoast/assets/toastify.js": "56e2c9cedd97f10e7e5f1cebd85d53e3",
"assets/packages/fluttertoast/assets/toastify.css": "a85675050054f179444bc5ad70ffc635",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"assets/AssetManifest.bin": "b653f8df5b494ccbeaa5a9e2ca5ed08b",
"assets/fonts/MaterialIcons-Regular.otf": "4a87478b2ac62c8f3b88f1f8b39279ea",
"assets/assets/images/email.png": "4cef03675a4f6ef35c9cd52e1b84e434",
"assets/assets/images/ic_term.png": "5080f0af762e99dbd12c821f80b37778",
"assets/assets/images/support_bottom_icon.png": "3ad08266d60846ebf9522916a4b4c88b",
"assets/assets/images/more_icon.png": "9649902608d6896d68373d4a20696c04",
"assets/assets/images/broadband_icon.png": "4a47dc45db9c8fb5d7a03036b910f667",
"assets/assets/images/cable_tv_icon.png": "20af004c869deacae0f0d43ae6b7df0f",
"assets/assets/images/qr_circle.png": "a0eafc947d9188f58b465c9f61bffb65",
"assets/assets/images/jio_logo.png": "5bee231ebb0518cbf7eba9333427c851",
"assets/assets/images/pw_qtech.png": "cff0195c869e08828df69a5dfd17c2d0",
"assets/assets/images/wallet.png": "708ab86405872f263e0962017a3e92d9",
"assets/assets/images/ic_about.png": "8ef5291e7201658c8afb01f9c46dc6de",
"assets/assets/images/login_bg.png": "66760e7895981f96cb21cf03fccf1d59",
"assets/assets/images/profile_bottom_icon.png": "8a93ee0bacd5e01cedac273acd32280d",
"assets/assets/images/municipal_tax_icon.png": "d44dcd493a761e80c91e6f24472525d5",
"assets/assets/images/housing_society.png": "d06a4f390cffcf2e731b5c145e06a947",
"assets/assets/images/dmt_icon.png": "57bf6eba3f315926ac88424ef29a83dc",
"assets/assets/images/settings.png": "f7e03aab1bfc73c2bfa226fe7a43897b",
"assets/assets/images/app_icon.png": "087a98402a123dc912adc2987bfb2010",
"assets/assets/images/thunder.png": "1a24b94fc63f5e0494ca2fb1f0b64c5d",
"assets/assets/images/calender.png": "923fe3009c0443f5a26bae143fd99661",
"assets/assets/images/support_new.png": "8bcef33f7c7d7077ba6e3763459fbbc7",
"assets/assets/images/electricity_icon.png": "e5bd67d12f95b1c4df4157edc48849fa",
"assets/assets/images/national_pension_system_icon.png": "2ca6192d9dd71d5d88c0b93ec3d63397",
"assets/assets/images/verified.png": "acacbfc73e0757da7979741b961059ea",
"assets/assets/images/water_icon.png": "0272ae24a377967f8caa474b63a0a33a",
"assets/assets/images/life_insurance_icon.png": "6446e5cdee1713d5ca0bb68fae4bba58",
"assets/assets/images/rental_icon.png": "897b1c8ac4df735cd3fa50aa07411147",
"assets/assets/images/ic_privacy.png": "0016e543d80e5f1846c467bb43c72a82",
"assets/assets/images/invoice_icon.png": "16d97da315436f2cf79f31acdcb9e68c",
"assets/assets/images/sim_icon.png": "69eec80aa7cbb7cd10104d27347b4841",
"assets/assets/images/horizontal_appicon_light.png": "05122187612f1a27396b7cd7f94a1493",
"assets/assets/images/account.png": "d4ab299874b96d5e47f561775012d852",
"assets/assets/images/offer_banner.png": "800b645d76ddef84f49ca1c88feb90ef",
"assets/assets/images/bhim_upi.png": "e4d5eff512131c1c3b6ed023ff78a9f1",
"assets/assets/images/small_logo.png": "51191e8ff585a6dbc7e2f3d472e84f44",
"assets/assets/images/graph_img.png": "f4787328e2d14cd5d3644d8a2c06c6bd",
"assets/assets/images/prepaid_icon.png": "5f4cda9ff3fd967386430dc55f355ec4",
"assets/assets/images/bsnl_logo.png": "3637de8e9de1c148006f86fb90ed36e8",
"assets/assets/images/bharat_bill_pay.png": "2ab89348f1ce973966f338a58a60ead5",
"assets/assets/images/filterCollection.png": "e8d59b7ce4f9449a7e86ba147f2b8f14",
"assets/assets/images/landline_icon.png": "e4cbe70c06c71a9b614eaffd5cbce120",
"assets/assets/images/history.png": "ebf9a31a15823f1fd9d02ed911dec894",
"assets/assets/images/ncmc_recharge_icon.png": "0119c275024d38937d51ab25306fe2bd",
"assets/assets/images/vertical_appicon.png": "30372c153ad3bc5e1cdb0c7068c460e4",
"assets/assets/images/credit_card_icon.png": "c751e85df59e0b33fd2ac585b238aa9d",
"assets/assets/images/idea_logo.png": "e96d06c7dcf94386abc1c1651ba8b12b",
"assets/assets/images/subscription_icon.png": "d67b32d2d92032ce1a72e08ff73af627",
"assets/assets/images/airtel_logo.png": "3ba33e8b273d0c008269e224a7ceb359",
"assets/assets/images/balance.png": "d903c3c3ac1f678e9b42664720dfa8d0",
"assets/assets/images/quintus_pay.png": "51191e8ff585a6dbc7e2f3d472e84f44",
"assets/assets/images/notifications.png": "c7056e41864b8384bec0c1e5e42d06c3",
"assets/assets/images/recurring_deposit_icon.png": "57f4aeed6e1ba4f5fb6c6b897330570f",
"assets/assets/images/loan_repayment_icon.png": "b4fc95ed96e0887b794a3ce623b2325c",
"assets/assets/images/business.png": "e0b6d1799b2d62a14392c99b04122812",
"assets/assets/images/bbps_assured.png": "437da33794f015efea8eb384da9adfcd",
"assets/assets/images/app_icon_light.png": "ebc0ce3c48dff30c159bbbf1fbb80aa2",
"assets/assets/images/profile.png": "febd67d2d75ef53d38ae4a308b1fd8da",
"assets/assets/images/bharat_bill_pay_light.png": "c11c9886358bf4f25c9605838db7437d",
"assets/assets/images/fastag_icon.png": "b0dff4a5d23b0885bec2f81e453b1d71",
"assets/assets/images/location.png": "cad7901e786eda3c999e08849298172a",
"assets/assets/images/call.png": "154faceb507ac6365606d396fb080b18",
"assets/assets/images/lpg_icon.png": "53cc8323f1f683758d258e46a5f4bc1f",
"assets/assets/images/hospital_pathology_icon.png": "abcf0c9866977d8a077fdebf0e23f2eb",
"assets/assets/images/bank.png": "52c7948514eab0f1e3213b3dafaef0b8",
"assets/assets/images/demo_qr.png": "45631a503a0307c9b5dc4812778a9e7d",
"assets/assets/images/education_icon.png": "332e351cb18a537914027bd4664427bc",
"assets/assets/images/circle_image.png": "5da34bb4d494526d1d638c2e9ef856e4",
"assets/assets/images/history_bottom_icon.png": "4440d96480ad383011a519c7b3066f8b",
"assets/assets/images/home_bottom_icon.png": "ef3fc087a63ce72a36193fd7adca952d",
"assets/assets/images/donation_icon.png": "66d39d49b7010621e8cf8fadde158ce8",
"assets/assets/images/insurance_icon.png": "239a7bae0835c600be3aceca11ebad46",
"assets/assets/images/user_new.png": "f0bba7ff6cc150967ef2a9a6355767a1",
"assets/assets/images/municipal_services_icon.png": "b46ed2f0098cee80f81cfcca49e8b753",
"assets/assets/images/view_balance.png": "42fa7af1e7c39b0c909025471a0173e0",
"assets/assets/images/piped_gas_icon.png": "14fe9dacd830cd0618c16972d19f061e",
"assets/assets/images/dynamic_qr.png": "b890c78a0885c0d716c4e78be61cf3ff",
"assets/assets/images/health_insurance_icon.png": "199fce45996ce6393fc04992c62d13e1",
"assets/assets/images/whatsapp.png": "adaf276e73434b921a34f17355b64a42",
"assets/assets/images/home_ic.png": "03867860176f287d3fba4988a3495cf7",
"assets/assets/images/postpaid_icon.png": "b27b0391d6540de648feea97387a1dbe",
"assets/assets/images/horizontal_appicon.png": "bb729ce3ac9225d639269c57d6bc2b31",
"assets/assets/images/prepaid_meter_icon.png": "dd37f7e1e3d812ac68b3cc65cb344358",
"assets/assets/images/quintus_logo.webp": "46d73130a159a65053c9de939cb7e4c9",
"assets/assets/images/club_association_icon.png": "515f09d0ff13aaa2249fa9a2794db58f",
"assets/assets/images/view_qr.png": "b59d231042c45b9f017add2637477d52",
"assets/assets/images/dth_icon.png": "8f130e97c2503f9d732ce2dec98ae21b",
"assets/assets/lottie/checked.json": "2f6fc47fe3424c11055396377479c4e3",
"assets/assets/lottie/under_process.json": "3b9c7c454edade0b3383b726e62e29a5",
"assets/assets/fonts/PoppinsBold.otf": "e47421f9b8cec2661620743c53475c8d",
"assets/assets/fonts/PoppinsRegular.otf": "de2dd9339ae7636475fcd91b3ed0e24f",
"assets/assets/fonts/PoppinsMedium.otf": "f88c443f02135a3ba091560e76ed767f",
"assets/assets/fonts/MontserratMedium.ttf": "b3ba703c591edd4aad57f8f4561a287b",
"assets/assets/fonts/PoppinsSemiBold.otf": "b0b3d360d13a9649222edd1d844dfc9c",
"assets/assets/data/services.json": "b356a7b4b6512e94f58b98498bb03acb",
"assets/assets/data/home_services.json": "2cc52d7745607ce4e90c971e0cbe7178",
"assets/assets/sound/bharat_sound.wav": "ca55d65552f4325d48a0981c49348f78",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
