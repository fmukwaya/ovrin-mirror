/* Public keys the app accepts for the signed live feed (ES256). Public data: safe to publish.
   The private half stays on the iMac in monitor/state/feed-key.pem and never leaves it.
   Two keys may be listed while a key is being replaced. Print a key's public half with:
   python3 deploy/feed/sign_feed.py --key monitor/state/feed-key.pem --pubkey */
window.OVRIN_FEED_KEYS=[
 {"kty":"EC","crv":"P-256","x":"lM6xstLhWEZO4wVRrJo5Q2LUE2STRIuCfnmku8IlAD0","y":"RR-QrLjDzw18wv_CiqD_k_iEwMmYAlhnuU-QQypvSZ8","kid":"c5c12cddda1e695a"}
];
