/* ---------- User guide (GitBook style) ---------- */
const GB = [
{id:"start", ms:"Bermula", en:"Getting started", pages:[
{id:"intro", ms:["Pengenalan", `<p>Sistem Pemantauan Pembelian merekod setiap pembelian dari permohonan hingga invois, menyimpan dokumen, memberi peringatan dan menyediakan borang serta laporan untuk Yayasan Sultan Haji Hassanal Bolkiah.</p>
<h2 id="apa">Apa yang boleh dilakukan</h2>
<ul><li>Merekod pembelian dan mengikuti setiap langkah: <b>601, 602, T-607, Indent, Delivery Order</b> dan <b>Invois</b>.</li>
<li>Untuk Sebutharga dan Tawaran, mengisi minit, tender, iklan, penilaian dan surat dalam kotak berwarna emas.</li>
<li>Melampirkan dokumen dan mengisi maklumat secara automatik daripada dokumen itu.</li>
<li>Mencetak Borang 601, 602 dan T-607 sebagai kertas, PDF atau Word.</li>
<li>Memantau anggaran tahunan dan menjana Laporan Anggaran.</li>
<li>Menerima peringatan tender dan langkah yang tertunggak.</li></ul>
<h2 id="menu">Menu sistem</h2>
<table class="gb-tbl"><thead><tr><th>Menu</th><th>Kegunaan</th></tr></thead><tbody>
<tr><td><b>Pembelian</b></td><td>Halaman utama: carian, kad ringkasan, senarai pembelian.</td></tr>
<tr><td><b>Pembelian baharu</b></td><td>Menambah satu pembelian.</td></tr>
<tr><td><b>Papan Pemuka</b></td><td>Graf dan ringkasan prestasi.</td></tr>
<tr><td><b>Anggaran</b></td><td>Penggunaan bajet mengikut tajuk perbelanjaan.</td></tr>
<tr><td><b>Laporan Anggaran</b></td><td>Laporan bajet untuk dicetak atau dimuat turun.</td></tr>
<tr><td><b>Senarai Rujukan</b></td><td>No. rujukan minit dan T-607.</td></tr>
<tr><td><b>Senarai Pembekal</b></td><td>Pembekal berdaftar dan no. sijil mereka.</td></tr>
<tr><td><b>Eksport / Import</b></td><td>Muat turun atau muat naik data dalam fail CSV.</td></tr>
<tr><td><b>Log Audit</b>, <b>Pengguna</b>, <b>Tetapan</b></td><td>Untuk Pentadbir.</td></tr>
<tr><td><b>Panduan</b></td><td>Panduan ini.</td></tr></tbody></table>
<div class="gb-note tip"><b>Petua</b>Pada telefon, gunakan menu di bahagian bawah (Utama, Ringkasan, Anggaran, Lagi) dan butang bulat <b>+</b> untuk pembelian baharu. Anda boleh memasang sistem sebagai aplikasi melalui butang <b>Pasang Aplikasi</b>.</div>`],
 en:["Introduction", `<p>The Purchase Tracker records every purchase from request to invoice, stores documents, gives reminders and prepares forms and reports for Yayasan Sultan Haji Hassanal Bolkiah.</p>
<h2 id="apa">What you can do</h2>
<ul><li>Record purchases and follow each step: <b>601, 602, T-607, Indent, Delivery Order</b> and <b>Invoice</b>.</li>
<li>For quotations and tenders, fill in the minutes, tender, advert, evaluation and letters in the gold boxes.</li>
<li>Attach documents and let the system fill in details from them.</li>
<li>Print Forms 601, 602 and T-607 on paper, as PDF or as Word.</li>
<li>Follow the yearly budget and create the Budget Report.</li>
<li>Receive reminders for tenders and unfinished steps.</li></ul>
<h2 id="menu">System menu</h2>
<table class="gb-tbl"><thead><tr><th>Menu</th><th>Use</th></tr></thead><tbody>
<tr><td><b>Purchases</b></td><td>Main page: search, summary cards, purchase list.</td></tr>
<tr><td><b>New purchase</b></td><td>Add one purchase.</td></tr>
<tr><td><b>Dashboard</b></td><td>Charts and a performance summary.</td></tr>
<tr><td><b>Budget</b></td><td>Budget use by expenditure head.</td></tr>
<tr><td><b>Budget Report</b></td><td>Budget report to print or download.</td></tr>
<tr><td><b>References</b></td><td>Minute and T-607 reference numbers.</td></tr>
<tr><td><b>Supplier list</b></td><td>Registered suppliers and their certificate numbers.</td></tr>
<tr><td><b>Export / Import</b></td><td>Download or upload data as a CSV file.</td></tr>
<tr><td><b>Audit log</b>, <b>Users</b>, <b>Settings</b></td><td>For Administrators.</td></tr>
<tr><td><b>User guide</b></td><td>This guide.</td></tr></tbody></table>
<div class="gb-note tip"><b>Tip</b>On a phone, use the bottom menu (Home, Summary, Budget, More) and the round <b>+</b> button for a new purchase. You can install the system as an app with the <b>Install app</b> button.</div>`]},
{id:"signin", ms:["Log masuk dan peranan", `<h2 id="masuk">Log masuk</h2>
<ol><li>Buka laman sistem.</li><li>Tekan <b>Log masuk dengan Microsoft</b> dan gunakan akaun syayasan.edu.bn anda.</li></ol>
<p>Jika anda melihat “Anda belum mempunyai akses ke sistem ini”, minta Pentadbir menambah anda dalam <b>Pengguna</b>, kemudian muat semula halaman.</p>
<h2 id="peranan">Peranan pengguna</h2>
<table class="gb-tbl"><thead><tr><th>Peranan</th><th>Boleh</th></tr></thead><tbody>
<tr><td><b>Pemerhati</b></td><td>Melihat pembelian, dokumen, laporan dan senarai.</td></tr>
<tr><td><b>Penyunting</b></td><td>Semua di atas, serta menambah dan mengemas kini pembelian, memuat naik dokumen, mengimport CSV dan menambah rujukan.</td></tr>
<tr><td><b>Pentadbir</b></td><td>Semua di atas, serta Pengguna, bajet, Log Audit, Tetapan dan senarai pembekal (muat naik PDF dan tambah manual).</td></tr>
<tr><td><b>Bos</b></td><td>Boleh melihat dan menyunting semua bahagian sistem, sama seperti Pentadbir.</td></tr></tbody></table>
<div class="gb-note info"><b>Maklumat</b>Menu yang tidak dibenarkan untuk peranan anda tidak dipaparkan.</div>`],
 en:["Signing in and roles", `<h2 id="masuk">Signing in</h2>
<ol><li>Open the system page.</li><li>Press <b>Log in with Microsoft</b> and use your syayasan.edu.bn account.</li></ol>
<p>If you see “You do not have access to this system yet”, ask an Administrator to add you under <b>Users</b>, then reload the page.</p>
<h2 id="peranan">User roles</h2>
<table class="gb-tbl"><thead><tr><th>Role</th><th>Can</th></tr></thead><tbody>
<tr><td><b>Viewer</b></td><td>See purchases, documents, reports and lists.</td></tr>
<tr><td><b>Editor</b></td><td>All of the above, plus add and update purchases, upload documents, import CSV and add references.</td></tr>
<tr><td><b>Admin</b></td><td>All of the above, plus Users, budgets, Audit log, Settings and the supplier list (PDF upload and manual add).</td></tr>
<tr><td><b>Boss</b></td><td>Can see and edit every part of the system, the same as an Admin.</td></tr></tbody></table>
<div class="gb-note info"><b>Note</b>Menus that your role may not use are not shown.</div>`]},
{id:"home", ms:["Halaman Pembelian", `<p>Halaman <b>Pembelian</b> ialah halaman pertama selepas log masuk.</p>
<ul><li><b>Kotak carian</b> di atas: cari tajuk, syarikat, no. PO, no. Delivery Order dan lain-lain. Tekan <kbd>/</kbd> untuk terus menaip di kotak ini.</li>
<li><b>Kad nombor</b>: jumlah pembelian, dalam proses, selesai dan dibatalkan.</li>
<li><b>Terbaharu</b>: pembelian yang baru ditambah.</li>
<li><b>Jubin penapis</b>: tekan untuk menapis senarai.</li>
<li><b>Senarai pembelian</b>: setiap kad menunjukkan tajuk, jenis, kaedah, jumlah harga, syarikat, no. PO, Delivery Order dan invois, <b>Dibuat oleh</b> (nama pengguna yang menambah pembelian itu), kemajuan dan bulatan langkah (601 hingga Invois) dengan tarikh setiap langkah yang telah siap.</li></ul>
<p>Tekan satu pembelian untuk membukanya. Hijau bermakna selesai, kuning bermakna langkah semasa.</p>
<div class="gb-note tip"><b>Petua</b>Perubahan oleh pengguna lain dipaparkan secara automatik tanpa memuat semula halaman.</div>`],
 en:["The Purchases page", `<p>The <b>Purchases</b> page is the first page after you sign in.</p>
<ul><li><b>Search box</b> at the top: find a title, company, PO no., Delivery Order no. and more. Press <kbd>/</kbd> to start typing in it.</li>
<li><b>Number cards</b>: total purchases, in progress, completed and cancelled.</li>
<li><b>Recently added</b>: the newest purchases.</li>
<li><b>Filter tiles</b>: tap to filter the list.</li>
<li><b>Purchase list</b>: each card shows the title, type, method, total price, company, PO, Delivery Order and invoice, <b>Created by</b> (the user who added the purchase), progress and the step circles (601 to Invoice) with the date of every finished step.</li></ul>
<p>Tap a purchase to open it. Green means done and yellow is the current step.</p>
<div class="gb-note tip"><b>Tip</b>Changes made by other users appear automatically, without reloading the page.</div>`]}
]},
{id:"use", ms:"Menggunakan sistem", en:"Using the system", pages:[
{id:"new", ms:["Menambah pembelian baharu", `<ol><li>Tekan <b>Pembelian baharu</b>.</li>
<li>Isi <b>Tajuk pembelian</b>, contohnya “24 Unit Desktop”.</li>
<li>Pilih <b>Jenis pembelian</b>: Pembelian Sekolah atau Pembelian Office.</li>
<li>Pilih <b>Kaedah pembelian</b> mengikut jumlah (lihat jadual di bawah).</li>
<li>Pilih <b>Tahun bajet</b> dan <b>Tajuk Perbelanjaan</b>. Anggaran yang diluluskan diisi secara automatik.</li>
<li>Isi <b>Senarai Barang</b>: keterangan, kuantiti dan harga seunit. Tekan <b>Tambah barang</b> untuk baris baharu.</li>
<li>Tekan <b>Simpan pembelian</b>.</li></ol>
<table class="gb-tbl"><thead><tr><th>Kaedah</th><th>Jumlah</th></tr></thead><tbody>
<tr><td>Pembelian Terus</td><td>Sehingga B$5,000</td></tr>
<tr><td>Sebutharga (SH)</td><td>B$5,001 hingga B$25,000</td></tr>
<tr><td>Tawaran (TN)</td><td>B$25,001 ke atas</td></tr></tbody></table>
<div class="gb-note warn"><b>Perhatian</b>Sistem memberi amaran jika kaedah tidak sepadan dengan jumlah barang, dengan butang untuk menukarnya.</div>
<div class="gb-note tip"><b>Petua</b><b>Jumlah</b> setiap baris barang boleh ditaip sendiri untuk semua kaedah. Jika anda hanya tahu jumlah harga, biarkan kuantiti kosong dan taip jumlahnya. Jika kuantiti dan harga seunit diisi, jumlah dikira sendiri. Kosongkan kotak Jumlah untuk kembali kepada pengiraan automatik.</div>
<p>Anda juga boleh memuat naik dokumen di bahagian atas borang supaya sistem mengisi maklumat secara automatik. Lihat <b>Melampirkan fail dan isian automatik</b>.</p>`],
 en:["Adding a new purchase", `<ol><li>Press <b>New purchase</b>.</li>
<li>Fill in <b>Purchase title</b>, for example “24 Desktop Units”.</li>
<li>Choose the <b>Purchase type</b>: School purchase or Office purchase.</li>
<li>Choose the <b>Purchase method</b> by amount (see the table below).</li>
<li>Choose the <b>Budget year</b> and <b>Expenditure head</b>. The approved budget fills in automatically.</li>
<li>Fill in the <b>Items</b>: description, quantity and unit price. Press <b>Add item</b> for another row.</li>
<li>Press <b>Save purchase</b>.</li></ol>
<table class="gb-tbl"><thead><tr><th>Method</th><th>Amount</th></tr></thead><tbody>
<tr><td>Direct purchase</td><td>Up to B$5,000</td></tr>
<tr><td>Sebutharga / quotation (SH)</td><td>B$5,001 to B$25,000</td></tr>
<tr><td>Tender (TN)</td><td>B$25,001 and above</td></tr></tbody></table>
<div class="gb-note warn"><b>Note</b>The system warns you if the method does not match the item total, with a button to change it.</div>
<div class="gb-note tip"><b>Tip</b>The <b>Total</b> of each item row can be typed by hand for every method. If you only know the total price, leave the quantity empty and type the total. When quantity and unit price are filled in, the total is worked out for you. Clear the Total box to go back to automatic.</div>
<p>You can also upload documents at the top of the form so the system fills in details automatically. See <b>Attaching files and auto-fill</b>.</p>`]},
{id:"steps", ms:["Langkah 601 hingga Invois", `<p>Setiap pembelian melalui enam langkah. Buka satu pembelian untuk melihat dan mengisi setiap langkah.</p>
<table class="gb-tbl"><thead><tr><th>Langkah</th><th>Isi</th></tr></thead><tbody>
<tr><td><b>601</b></td><td>Permohonan pembelian: barang, justifikasi, tarikh 601, catatan. Anda boleh melampirkan <b>Sebutharga</b> dan, jika ada, <b>Permintaan daripada E-mel atau Minit</b> (pilihan).</td></tr>
<tr><td><b>602</b></td><td>Maklumat syarikat, no. sijil, sebutharga dan harga yang disokong.</td></tr>
<tr><td><b>T-607</b></td><td>Permohonan penyediaan Borang Pesanan: rujukan, tarikh, dokumen yang disertakan.</td></tr>
<tr><td><b>Indent</b></td><td>No. PO, tarikh PO, tarikh tandatangan Ketua Bahagian dan Penolong Pengarah Urusan, catatan PO. Tarikh yang dipaparkan pada bulatan langkah Indent ialah tarikh <b>Ditandatangani Penolong Pengarah Urusan</b>.</td></tr>
<tr><td><b>Delivery Order</b></td><td>No. Delivery Order, tarikh, diterima oleh, jaminan.</td></tr>
<tr><td><b>Invois</b></td><td>No. dan tarikh invois, jumlah invois.</td></tr></tbody></table>
<ul><li>Tarikh 601, 602 dan T-607 diisi dengan tarikh hari ini secara automatik sehingga langkah itu ditanda <b>Selesai</b>. Anda boleh menukarnya.</li>
<li>Tandakan <b>Selesai</b> apabila sesuatu langkah siap, atau <b>Batal</b> jika pembelian dibatalkan. Apabila <b>Batal</b> ditanda, kotak <b>Minit Pembatalan</b> muncul di bawah langkah itu: isi no. rujukan minit dan tarikh minit, kemudian lampirkan fail minit.</li>
<li>Jumlah Tuntutan dalam Indent mengikut harga sebutharga yang disokong, dan Jumlah Invois mengikut Indent. Sistem memberi peringatan jika invois tidak sama dengan Indent.</li></ul>
<div class="gb-note tip"><b>Petua</b>Gunakan butang <b>Borang 601</b>, <b>Borang 602</b> dan <b>T-607</b> di bahagian bawah borang untuk mencetak.</div>`],
 en:["Steps 601 to Invoice", `<p>Every purchase goes through six steps. Open a purchase to see and fill in each step.</p>
<table class="gb-tbl"><thead><tr><th>Step</th><th>Fill in</th></tr></thead><tbody>
<tr><td><b>601</b></td><td>Purchase request: items, justification, 601 date, remarks. You can attach the <b>Quotation</b> and, if there is one, the <b>Request from e-mail or minute</b> (optional).</td></tr>
<tr><td><b>602</b></td><td>Company details, certificate no., quotation and the supported price.</td></tr>
<tr><td><b>T-607</b></td><td>Request to prepare the Order Form: reference, date, documents attached.</td></tr>
<tr><td><b>Indent</b></td><td>PO no., PO date, dates signed by the Head of Division and the Assistant Managing Director, PO remarks. The date shown on the Indent step circle is the date <b>Signed by Assistant Managing Director</b>.</td></tr>
<tr><td><b>Delivery Order</b></td><td>Delivery Order no., date, received by, warranty.</td></tr>
<tr><td><b>Invoice</b></td><td>Invoice no. and date, invoice total.</td></tr></tbody></table>
<ul><li>The 601, 602 and T-607 dates fill in with today’s date until the step is marked <b>Completed</b>. You can change them.</li>
<li>Mark <b>Completed</b> when a step is finished, or <b>Cancel</b> if the purchase is cancelled. When <b>Cancel</b> is ticked, a <b>Cancellation Minute</b> box appears under that step: fill in the minute reference no. and minute date, then attach the minute file.</li>
<li>The claim total in Indent follows the supported quotation price, and the invoice total follows the Indent. The system reminds you if the invoice differs from the Indent.</li></ul>
<div class="gb-note tip"><b>Tip</b>Use the <b>Form 601</b>, <b>Form 602</b> and <b>T-607</b> buttons at the bottom of the form to print.</div>`]},
{id:"tender", ms:["Sebutharga dan Tawaran", `<p>Untuk Sebutharga dan Tawaran, kotak berwarna emas dipaparkan sebelum 601. Lengkapkan mengikut susunan:</p>
<ol><li><b>Minit Permohonan kepada PPU</b>: no. rujukan dan tarikh minit.</li>
<li><b>Nombor Rujukan Sebutharga / Tender</b>: isi <b>No. Rujukan Tender</b> dan tarikh rujukan (pilihan, tidak menghalang langkah seterusnya).</li>
<li><b>Dokumen Tender</b>: no. dan tajuk tender. <b>No. Tender</b> diisi sendiri daripada No. Rujukan Tender di atas (contoh: <code>(042) JKT YSHHB/SH/BTM/2026</code>), dan masih boleh disunting. Tarikh tutup diisi sendiri 2 minggu selepas tarikh dikeluarkan (boleh diubah).</li>
<li><b>Iklan</b>: tarikh iklan. Untuk tender tertutup (jemputan melalui e-mel sahaja), tandakan <b>Tender tertutup</b>. Untuk tender terbuka (melalui laman web, Instagram dan Facebook), tandakan <b>Tender terbuka</b>. Hanya satu daripada dua boleh ditandakan.</li>
<li><b>Tarikh Tutup Tender</b>: tarikh dan masa tutup, bilangan tawaran diterima. Masa tutup diisi sendiri 02:30 PM (boleh diubah). Kiraan hari dipaparkan.</li>
<li><b>Penilaian Tender</b>: syarikat dan harga dicadangkan.</li>
<li><b>Minit Sokongan / T606</b>: no. rujukan dan tarikh minit.</li>
<li><b>Surat Setuju Terima dan Penolakan</b>: syarikat berjaya dan no. rujukan surat setuju terima, serta setiap syarikat ditolak dengan no. rujukan surat penolakan.</li>
<li><b>Surat Penerimaan daripada Pembekal</b>: surat penerimaan daripada syarikat berjaya.</li></ol>
<p>Nama syarikat dicadangkan mengalir sendiri ke Syarikat Berjaya, Nama Syarikat (Pembekal) dan Nama Syarikat dalam 602. Anda masih boleh mengubahnya.</p>
<div class="gb-note tip"><b>Petua</b>Tandakan <b>Selesai</b> pada setiap kotak apabila siap. Tag di senarai pembelian bertukar hijau dengan ✓. No. minit boleh diambil daripada <b>Senarai Rujukan</b>.</div>`],
 en:["Quotations and tenders", `<p>For quotations and tenders, gold boxes appear before 601. Complete them in this order:</p>
<ol><li><b>Application minute to PPU</b>: reference no. and minute date.</li>
<li><b>Quotation / Tender reference no.</b>: fill in the <b>Tender reference no.</b> and the reference date (optional, it does not block the next steps).</li>
<li><b>Tender document</b>: tender no. and title. The <b>Tender no.</b> fills in by itself from the Tender reference no. above (for example <code>(042) JKT YSHHB/SH/BTM/2026</code>) and can still be edited. The closing date fills in 2 weeks after the issue date (you can change it).</li>
<li><b>Advert</b>: date of the advert. For a closed tender (invitations by e-mail only), tick <b>Closed tender</b>. For an open tender (through the website, Instagram and Facebook), tick <b>Open tender</b>. Only one of the two can be ticked.</li>
<li><b>Tender closing date</b>: closing date and time, number of bids received. The closing time fills in as 02:30 PM (you can change it). The days left are shown.</li>
<li><b>Tender evaluation</b>: recommended company and price.</li>
<li><b>Support minute / T606</b>: reference no. and minute date.</li>
<li><b>Award and reject letter</b>: the successful company and the award letter reference, and each rejected company with its rejection letter reference.</li>
<li><b>Acceptance letter from vendor</b>: the acceptance letter from the successful company.</li></ol>
<p>The company name flows by itself into Successful company, Company name (vendor) and the company name in 602. You can still change it.</p>
<div class="gb-note tip"><b>Tip</b>Tick <b>Completed</b> on each box when done. The tag on the purchase list turns green with ✓. Minute numbers can be taken from <b>References</b>.</div>`]},
{id:"rental", ms:["Sewaan Tahunan / Bulanan", `<p>Gunakan kaedah <b>Sewaan Tahunan / Bulanan</b> untuk komputer dan alatan yang disewa. Apabila kaedah ini dipilih, <b>Jenis pembelian</b> bertukar kepada Pembelian Sekolah dan tajuk perbelanjaan <b>2F - Perbelanjaan Berulang-ulang - Penyewaan Komputer dan Alatan Pejabat/Kelas(Sekolah Yayasan)</b> dipilih secara automatik.</p>
<h2 id="butiran">Satu pembelian untuk satu sewaan</h2>
<p>Buat <b>satu pembelian sahaja</b> untuk setiap sewaan, contohnya “Penyewaan 1 Laptop & 23 Desktop”. Butiran sewaan sama bagi semua bayaran, jadi isi sekali sahaja:</p>
<ul><li><b>Jenis sewaan</b> (laptop, desktop, laptop dan desktop, mesin fotostat atau lain-lain), <b>Sewaan bermula (bulan)</b> dan <b>Tempoh sewaan</b> (tahun atau bulan). Bulan tamat dikira sendiri.</li>
<li><b>Bilangan unit</b> dan <b>Harga seunit</b> untuk laptop dan desktop. Tekan <b>+ Tambah barang</b> untuk barang lain seperti monitor, headset atau pencetak, sebanyak yang perlu. Pilih sama ada harga itu sebulan atau setahun.</li>
<li><b>Jumlah sewaan sebulan</b> dikira sendiri dan <b>Harga setahun</b> ialah 12 bulan. Taip jumlah sebulan anda sendiri jika berbeza.</li>
<li>Muat naik dokumen sewaan sekali sahaja di bawah <b>Dokumen sewaan</b>: <b>Dokumen Tender</b>, <b>Surat Setuju Terima kepada Pembekal</b>, <b>Surat Penerimaan daripada Pembekal</b>, <b>Tender 601</b>, <b>Tender 602</b>, <b>Tender Indent</b> dan <b>Tender Nota Penghantaran (DO)</b>.</li></ul>
<h2 id="bayaran">Bayaran bulanan atau berkala</h2>
<p>Setiap bayaran ialah satu kad di bawah <b>Bayaran</b>. Tekan <b>+ Tambah bayaran</b> untuk bulan atau suku tahun yang seterusnya. Bayaran baharu bermula pada bulan selepas bayaran terakhir dan sama panjang, dan boleh diubah. Setiap bayaran ada:</p>
<ul><li><b>Bayaran sewaan dari bulan … hingga bulan …</b>, ikut invois pembekal.</li>
<li><b>Rujukan Indent</b>, <b>Rujukan Delivery Order</b> dan <b>Rujukan Invois</b>.</li>
<li>Muat naik <b>601</b>, <b>602</b>, <b>T-607</b>, <b>Indent</b>, <b>Nota Penghantaran (DO)</b> dan <b>Invois</b> bagi bayaran itu.</li></ul>
<h2 id="mula">Sewaan yang sudah bermula</h2>
<p>Sewaan boleh sudah bermula pada tahun lepas atau sedang berjalan. Isi bulan mula sebenar dan tempoh sewaan. Untuk setiap tahun bajet, buat satu pembelian dan pilih <b>Tahun bajet</b> yang sepadan. Bayaran pertama diisi sendiri mengikut bahagian sewaan yang jatuh dalam tahun itu. Contoh: sewaan bermula Mac 2025 selama 3 tahun, tahun bajet 2026 ialah Jan-2026 hingga Dis-2026. Ubah bulan bayaran supaya sama dengan invois pembekal.</p>
<p>Jumlah yang dikira dalam <b>Anggaran</b> ialah jumlah sebulan × jumlah bulan semua bayaran dalam tahun bajet itu. Amaran ⚠ dipaparkan jika bulan bayaran bertindih atau di luar tempoh sewaan atau tahun bajet.</p>
<div class="gb-note info"><b>Maklumat</b>Langkah 601 hingga Invois tidak dipaparkan untuk sewaan. Bulatan langkah pada senarai mengikut <b>bayaran yang terakhir</b>: ditanda sendiri apabila failnya dimuat naik atau rujukannya diisi. Tandakan <b>Selesai</b> apabila sewaan bagi tahun bajet itu selesai.</div>`],
 en:["Yearly / Monthly Rental", `<p>Use the <b>Yearly / Monthly Rental</b> method for rented computers and equipment. When this method is chosen, the <b>Purchase type</b> changes to School purchase and the expenditure head <b>2F - Perbelanjaan Berulang-ulang - Penyewaan Komputer dan Alatan Pejabat/Kelas(Sekolah Yayasan)</b> is selected automatically.</p>
<h2 id="butiran">One purchase for one rental</h2>
<p>Make <b>one purchase only</b> for each rental, for example “Penyewaan 1 Laptop & 23 Desktop”. The rental details are the same for every payment, so fill them in once:</p>
<ul><li><b>Type of rental</b> (laptop, desktop, laptop and desktop, photocopy machine or others), <b>Rental started (month)</b> and <b>Rental period</b> (years or months). The end month is worked out for you.</li>
<li><b>Number of units</b> and <b>Price per unit</b> for laptops and desktops. Press <b>+ Add item</b> for other items such as monitors, headsets or printers, as many as you need. Choose whether the price is per month or per year.</li>
<li><b>Monthly rental total</b> is worked out for you and the <b>Yearly price</b> is 12 months. Type your own monthly total if it differs.</li>
<li>Upload the rental documents once under <b>Rental documents</b>: <b>Tender Document</b>, <b>Award Letter to Vendor</b>, <b>Acceptance Letter From Vendor</b>, <b>Tender 601</b>, <b>Tender 602</b>, <b>Tender Indent</b> and <b>Tender Delivery Order</b>.</li></ul>
<h2 id="bayaran">Monthly or periodic payments</h2>
<p>Each payment is one card under <b>Payments</b>. Press <b>+ Add payment</b> for the next month or quarter. A new payment starts the month after the last payment and has the same length, and you can change it. Each payment has:</p>
<ul><li><b>Rental payment from month … to month …</b>, following the vendor invoice.</li>
<li><b>Indent reference</b>, <b>Delivery Order reference</b> and <b>Invoice reference</b>.</li>
<li>Uploads for <b>601</b>, <b>602</b>, <b>T-607</b>, <b>Indent</b>, <b>Delivery Order</b> and <b>Invoice</b> of that payment.</li></ul>
<h2 id="mula">A rental that has already started</h2>
<p>A rental may have started last year or already be running. Fill in the real start month and the rental period. For each budget year, make one purchase and choose the matching <b>Budget year</b>. The first payment fills in by itself for the part of the rental that falls in that year. Example: a rental that started in March 2025 for 3 years gives Jan-2026 to Dec-2026 for budget year 2026. Change the payment months to match the vendor invoice.</p>
<p>The amount counted in <b>Budget</b> is the monthly total × the number of months of all payments in that budget year. A ⚠ warning appears if payment months overlap or fall outside the rental period or the budget year.</p>
<div class="gb-note info"><b>Note</b>Steps 601 to Invoice are not shown for a rental. The step circles on the list follow the <b>last payment</b>: they tick by themselves when its file is uploaded or its reference is filled in. Tick <b>Completed</b> when the rental for that budget year is done.</div>`]},
{id:"extra601", ms:["Varian Order dan Tambah Budget", `<p>Pada kotak <b>601</b> untuk Sebutharga dan Tawaran, terdapat dua kotak tanda untuk 601 tambahan:</p>
<ul><li><b>Tambah 601 lain (Varian Order)</b></li><li><b>Tambah 601 lain (Tambah budget)</b></li></ul>
<p>Setiap satu membuka borang 601 tambahan dengan tarikh, tajuk perbelanjaan, anggaran yang diluluskan, senarai barang (jumlah boleh diubah sendiri) dan ulasan. Gunakan butang <b>Borang 601 (Varian Order)</b> atau <b>Borang 601 (Tambah Budget)</b> untuk mencetaknya.</p>
<h2 id="kesan">Kesan pada jumlah</h2>
<ul><li>Jumlah setiap 601 tambahan dikira di bawah tajuk perbelanjaannya sendiri pada kad Anggaran dan Laporan Anggaran.</li>
<li>Pada Borang 602, baris <b>Anggaran pembelian (Ruj 601)</b> menunjukkan jumlah 601 asal dan setiap 601 tambahan, contohnya <b>B$15,144.00 + B$7,606.00</b>.</li>
<li>Jika jumlah akhir (PO, invois atau sebutharga) sudah merangkumi semuanya, jumlah tidak dikira dua kali.</li></ul>
<div class="gb-note info"><b>Maklumat</b>Menyahtanda kotak tidak memadam data. Data dikekalkan jika anda menandakannya semula.</div>`],
 en:["Variation Order and Add Budget", `<p>In the <b>601</b> box for quotations and tenders there are two tick boxes for an extra 601:</p>
<ul><li><b>Add another 601 (Variation Order)</b></li><li><b>Add another 601 (Add budget)</b></li></ul>
<p>Each one opens an extra 601 form with a date, expenditure head, approved budget, items (the total can be typed by hand) and comments. Use the <b>Form 601 (Variation Order)</b> or <b>Form 601 (Add Budget)</b> button to print it.</p>
<h2 id="kesan">Effect on the totals</h2>
<ul><li>The total of each extra 601 is counted under its own expenditure head on the Budget cards and in the Budget Report.</li>
<li>On Form 602, the line <b>Purchase estimate (Ref 601)</b> shows the original 601 total and each extra 601, for example <b>B$15,144.00 + B$7,606.00</b>.</li>
<li>If the final amount (PO, invoice or quotation) already covers everything, the amount is not counted twice.</li></ul>
<div class="gb-note info"><b>Note</b>Unticking a box does not delete the data. It is kept if you tick it again.</div>`]},
{id:"dates", ms:["Menaip tarikh", `<p>Semua tarikh dalam sistem menggunakan format <b>17-Nov-2026</b>.</p>
<ul><li>Taip tarikh terus di dalam kotak, atau tekan butang <b>kalendar</b> di sebelahnya untuk memilih.</li>
<li>Selepas anda berpindah ke kotak lain, tarikh ditulis semula dalam format yang betul.</li>
<li>Kotak bulan (Surat Setuju Terima dan Penolakan) menggunakan <b>Nov-2026</b>.</li></ul>
<h2 id="cara">Cara menaip yang diterima</h2>
<table class="gb-tbl"><thead><tr><th>Anda taip</th><th>Hasil</th></tr></thead><tbody>
<tr><td><code>5-dec-2026</code></td><td>05-Dec-2026</td></tr>
<tr><td><code>17/11/2026</code> atau <code>17-11-26</code></td><td>17-Nov-2026</td></tr>
<tr><td><code>17112026</code></td><td>17-Nov-2026</td></tr>
<tr><td><code>3 Mac 2027</code> atau <code>12 Okt 2026</code></td><td>03-Mar-2027, 12-Oct-2026</td></tr></tbody></table>
<div class="gb-note warn"><b>Perhatian</b>Tarikh yang tidak wujud, seperti 31-Feb-2026, ditolak dan kotak kembali kepada tarikh sebelumnya.</div>
<p>Borang cetak, fail Word, laporan dan senarai juga memaparkan tarikh dalam format ini. Anda boleh menaip tarikh dengan cara yang sama semasa membetulkan pratonton borang.</p>`],
 en:["Entering dates", `<p>All dates in the system use the format <b>17-Nov-2026</b>.</p>
<ul><li>Type the date straight into the box, or press the <b>calendar</b> button beside it to pick one.</li>
<li>When you move to another box, the date is rewritten in the correct format.</li>
<li>Month boxes (Award and reject letter) use <b>Nov-2026</b>.</li></ul>
<h2 id="cara">Accepted ways of typing</h2>
<table class="gb-tbl"><thead><tr><th>You type</th><th>Result</th></tr></thead><tbody>
<tr><td><code>5-dec-2026</code></td><td>05-Dec-2026</td></tr>
<tr><td><code>17/11/2026</code> or <code>17-11-26</code></td><td>17-Nov-2026</td></tr>
<tr><td><code>17112026</code></td><td>17-Nov-2026</td></tr>
<tr><td><code>3 Mac 2027</code> or <code>12 Okt 2026</code></td><td>03-Mar-2027, 12-Oct-2026</td></tr></tbody></table>
<div class="gb-note warn"><b>Note</b>A date that does not exist, such as 31-Feb-2026, is refused and the box goes back to the earlier date.</div>
<p>Printed forms, Word files, reports and lists also show dates in this format. You can type dates the same way when correcting a form preview.</p>`]},
{id:"files", ms:["Melampirkan fail dan isian automatik", `<ol><li>Tekan <b>Lampirkan fail</b> pada langkah yang berkaitan. Fail PDF, Word, Excel, JPG dan PNG diterima (Word dan Excel sehingga 10 MB).</li>
<li>Sebutharga dilampirkan di langkah <b>601</b> (kotak <b>Sebutharga</b>); langkah 602 tidak perlu memuat naik fail. Untuk Sebutharga, Indent, Delivery Order, Invois dan Surat Setuju Terima dan Penolakan, sistem membaca dokumen dan mengisi maklumat secara automatik (sebutharga mengisi maklumat syarikat dan harga dalam 602).</li>
<li>Satu fail Word yang mengandungi banyak surat penolakan akan menambah setiap syarikat dan no. rujukannya.</li>
<li>Untuk fail yang sudah dilampirkan dalam Surat Setuju Terima dan Penolakan, tekan <b>Baca surat</b>.</li>
<li>Semak maklumat yang diisi, kemudian tekan <b>Simpan pembelian</b>.</li></ol>
<p>Anda juga boleh menggunakan kotak <b>Muat naik dokumen untuk mengisi secara automatik</b> di atas borang untuk beberapa dokumen sekali gus.</p>
<div class="gb-note info"><b>Maklumat</b>Fail Word lama (.doc) dan Excel dilampirkan tetapi tidak dibaca. Dokumen imbasan perlu jelas supaya dapat dibaca.</div>
<p>Butang <b>Sebutharga</b>, <b>Indent</b>, <b>Delivery Order</b> dan <b>Invois</b> di bahagian bawah borang membuka dokumen yang telah dilampirkan.</p>`],
 en:["Attaching files and auto-fill", `<ol><li>Press <b>Attach file</b> on the relevant step. PDF, Word, Excel, JPG and PNG files are accepted (Word and Excel up to 10 MB).</li>
<li>The quotation is attached in step <b>601</b> (the <b>Quotation</b> box); step 602 needs no upload. For the quotation, Indent, Delivery Order, Invoice and the Award and reject letter, the system reads the document and fills in the details automatically (the quotation fills in the company and price details in 602).</li>
<li>One Word file holding many rejection letters adds every company with its reference no.</li>
<li>For a file already attached in the Award and reject letter, press <b>Read letter</b>.</li>
<li>Check the details that were filled in, then press <b>Save purchase</b>.</li></ol>
<p>You can also use the <b>Upload documents to fill in automatically</b> box above the form to add several documents at once.</p>
<div class="gb-note info"><b>Note</b>Old Word (.doc) and Excel files are attached but not read. Scanned documents must be clear enough to read.</div>
<p>The <b>Quotation</b>, <b>Indent</b>, <b>Delivery Order</b> and <b>Invoice</b> buttons at the bottom of the form open the documents that were attached.</p>`]},
{id:"search", ms:["Mencari dan menapis", `<ul><li><b>Semua / Pembelian Sekolah / Pembelian Office</b>: tapis mengikut jenis.</li>
<li><b>Kotak carian</b>: cari tajuk, syarikat, no. PO, no. Delivery Order dan lain-lain. Tekan <kbd>/</kbd> untuk terus menaip.</li>
<li><b>Semua kaedah</b>: tapis Pembelian Terus, Sebutharga atau Tawaran.</li>
<li><b>Semua pembuat</b>: tapis pembelian mengikut pengguna yang menambahnya. Nama pembuat juga boleh dicari dalam kotak carian.</li>
<li><b>Bulatan status</b> (601, 602, Selesai, Dibatalkan) dan <b>kad bajet</b>: tekan untuk menapis.</li>
<li><b>✕ Kosongkan tapisan</b>: buang semua tapisan sekali gus.</li></ul>`],
 en:["Searching and filtering", `<ul><li><b>All / School purchase / Office purchase</b>: filter by type.</li>
<li><b>Search box</b>: find a title, company, PO no., Delivery Order no. and more. Press <kbd>/</kbd> to start typing.</li>
<li><b>All methods</b>: filter Direct purchase, Sebutharga or Tender.</li>
<li><b>All creators</b>: filter purchases by the user who added them. The creator’s name can also be found in the search box.</li>
<li><b>Status circles</b> (601, 602, Completed, Cancelled) and <b>budget cards</b>: tap to filter.</li>
<li><b>✕ Clear filters</b>: remove all filters at once.</li></ul>`]},
{id:"alerts", ms:["Pemberitahuan", `<p>Tekan ikon loceng <b>Pemberitahuan</b> di bahagian atas halaman.</p>
<ul><li>Tab <b>Semua</b> menunjukkan semua peringatan.</li><li>Tab <b>Tender</b> memantau tarikh tender.</li><li>Tab <b>Minit</b> menunjukkan minit yang tertunggak.</li></ul>
<p>Tab Tender menunjukkan tarikh dikeluarkan dan tarikh tutup setiap tender, serta peringatan 3, 2 dan 1 hari sebelum tender dibuka dan sebelum tender ditutup, pada hari ia dibuka atau ditutup, dan apabila tarikh tutup telah lepas. Yang paling mendesak dipaparkan dahulu.</p>
<p>Peringatan juga dihantar untuk langkah yang belum siap, dokumen yang belum dilampirkan dan invois yang tidak sama dengan jumlah Indent. Tekan peringatan untuk membuka pembelian itu.</p>`],
 en:["Notifications", `<p>Press the <b>Notifications</b> bell at the top of the page.</p>
<ul><li>The <b>All</b> tab shows every reminder.</li><li>The <b>Tender</b> tab follows tender dates.</li><li>The <b>Minute</b> tab shows minutes that are still outstanding.</li></ul>
<p>The Tender tab shows the issue and closing dates of each tender, with reminders 3, 2 and 1 days before a tender opens and before it closes, on the day it opens or closes, and when the closing date has passed. The most urgent is shown first.</p>
<p>Reminders are also sent for unfinished steps, documents not yet attached and invoices that differ from the Indent total. Tap a reminder to open that purchase.</p>`]}
]},
{id:"docs", ms:"Borang dan laporan", en:"Forms and reports", pages:[
{id:"forms", ms:["Mencetak borang, PDF dan Word", `<ol><li>Dalam borang pembelian, tekan <b>Borang 601</b>, <b>Borang 602</b> atau <b>T-607</b>.</li>
<li>Semak pratonton. Betulkan maklumat terus pada kotak berwarna kuning jika perlu.</li>
<li>Tekan <b>Muat turun PDF</b>, <b>Muat turun Word</b> atau <b>Cetak</b>.</li></ol>
<ul><li><b>Tutup</b> mengekalkan pembetulan anda pada pembelian itu; <b>Simpan</b> menyimpannya.</li>
<li>Semua borang berukuran A4. Borang T-607 dicetak mengufuk dan diletakkan di tengah muka surat.</li>
<li>Jika teks kerja panjang, borang dikecilkan sedikit supaya muat pada satu muka surat.</li>
<li>Tarikh dipaparkan seperti <b>17-Nov-2026</b>.</li></ul>
<div class="gb-note info"><b>Maklumat</b>Muat turun PDF memerlukan sambungan internet. Fail Word dibuat daripada templat borang asal supaya mudah disunting.</div>
<div class="gb-note tip"><b>Petua</b>Pada T-607, ruang untuk tandatangan disediakan di bawah “Dengan hormat,”.</div>`],
 en:["Printing forms, PDF and Word", `<ol><li>In the purchase form, press <b>Form 601</b>, <b>Form 602</b> or <b>T-607</b>.</li>
<li>Check the preview. Correct details directly in the yellow boxes if needed.</li>
<li>Press <b>Download PDF</b>, <b>Download Word</b> or <b>Print</b>.</li></ol>
<ul><li><b>Close</b> keeps your corrections on that purchase; <b>Save</b> saves them.</li>
<li>All forms are A4. The T-607 prints in landscape and sits in the middle of the page.</li>
<li>If the work text is long, the form is made slightly smaller so it fits on one page.</li>
<li>Dates are shown like <b>17-Nov-2026</b>.</li></ul>
<div class="gb-note info"><b>Note</b>Downloading a PDF needs an internet connection. The Word file is made from the original form template so it is easy to edit.</div>
<div class="gb-note tip"><b>Tip</b>On the T-607, space for a signature is left under “Dengan hormat,”.</div>`]},
{id:"report", ms:["Laporan pembelian", `<ol><li>Apabila semua langkah 601 hingga Invois ditanda Selesai, butang <b>Buat laporan</b> dipaparkan.</li>
<li>Tekan butang itu untuk melihat laporan dua muka surat: ringkasan, senarai barang, setiap langkah dengan butirannya dan senarai dokumen.</li>
<li>Tekan <b>Muat turun PDF</b> atau <b>Cetak</b>.</li></ol>`],
 en:["Purchase report", `<ol><li>When all steps 601 to Invoice are marked Completed, the <b>Create report</b> button appears.</li>
<li>Press it to see a two-page report: summary, item list, each step with its details and the document list.</li>
<li>Press <b>Download PDF</b> or <b>Print</b>.</li></ol>`]},
{id:"budget", ms:["Anggaran dan Laporan Anggaran", `<h2 id="anggaran">Menu Anggaran</h2>
<p>Kad <b>Anggaran</b> menunjukkan anggaran, perbelanjaan dan baki bagi setiap tajuk perbelanjaan. Pilih tahun pada bahagian atas (tahun semasa dibuka secara automatik). Tekan satu kad untuk menapis pembelian bagi tajuk itu.</p>
<h2 id="urus">Mengurus bajet (Pentadbir)</h2>
<ol><li>Tekan <b>Urus bajet</b>.</li><li>Pilih <b>Tahun</b> dan tab Pembelian Sekolah atau Pembelian Office.</li>
<li>Isi setiap <b>Tajuk Perbelanjaan</b> dan anggarannya. Tekan <b>+ Tambah tajuk</b> untuk menambah.</li>
<li>Untuk tahun baharu, tekan <b>+ Tahun baharu</b>. Tajuk dan jumlah tahun sebelumnya disalin untuk dikemas kini.</li>
<li>Tekan <b>Simpan bajet</b>.</li></ol>
<div class="gb-note tip"><b>Petua</b>Lakukan ini pada awal Januari setiap tahun.</div>
<h2 id="laporan">Laporan Anggaran</h2>
<p>Buka dari menu <b>Laporan Anggaran</b>, dari pautan <b>Laporan</b> pada kad bajet, atau dari <b>Laporan semua tajuk</b> pada tajuk kumpulan.</p>
<ul><li>Pilih tahun, jenis, tajuk perbelanjaan (satu atau semua) dan sama ada barang dipaparkan.</li>
<li>Laporan dipaparkan pada A4 mengufuk: ringkasan dan jadual pembelian dengan nombor muka surat dan jumlah.</li>
<li>Pembelian yang dibatalkan tidak dimasukkan. Varian Order dan Tambah Budget dipaparkan di bawah tajuk masing-masing.</li>
<li>Tekan <b>Muat turun PDF</b> atau <b>Cetak</b>.</li></ul>`],
 en:["Budget and the Budget Report", `<h2 id="anggaran">The Budget menu</h2>
<p>The <b>Budget</b> cards show the estimate, spending and balance for each expenditure head. Choose the year at the top (the current year opens automatically). Tap a card to filter the purchases for that head.</p>
<h2 id="urus">Managing the budget (Admin)</h2>
<ol><li>Press <b>Manage budget</b>.</li><li>Choose the <b>Year</b> and the School purchase or Office purchase tab.</li>
<li>Fill in each <b>Expenditure head</b> and its amount. Press <b>+ Add head</b> to add one.</li>
<li>For a new year, press <b>+ New year</b>. The heads and amounts of the previous year are copied for you to update.</li>
<li>Press <b>Save budget</b>.</li></ol>
<div class="gb-note tip"><b>Tip</b>Do this at the start of January each year.</div>
<h2 id="laporan">The Budget Report</h2>
<p>Open it from the <b>Budget Report</b> menu, from the <b>Report</b> link on a budget card, or from <b>Report for all heads</b> on a group title.</p>
<ul><li>Choose the year, type, expenditure head (one or all) and whether the items are shown.</li>
<li>The report is A4 landscape: a summary and a table of purchases with page numbers and totals.</li>
<li>Cancelled purchases are left out. Variation Orders and Add Budget amounts appear under their own heads.</li>
<li>Press <b>Download PDF</b> or <b>Print</b>.</li></ul>`]}
]},
{id:"lists", ms:"Senarai", en:"Lists", pages:[
{id:"suppliers", ms:["Senarai Pembekal", `<p>Menu <b>Senarai Pembekal</b> menunjukkan pembekal berdaftar dengan no. sijil dan tempoh sah. Gunakan kotak carian (nama atau no. sijil) dan penapis status. Tekan <b>Salin</b> untuk menyalin no. sijil.</p>
<h2 id="auto">Isian automatik</h2>
<p>Di bawah kotak nama syarikat dalam borang, tekan <b>Pilih daripada senarai</b>. Apabila nama atau no. sijil sepadan dengan senarai, kotak lain diisi dan satu nota menunjukkan sama ada sijil masih sah.</p>
<h2 id="pdf">Memuat naik senarai terkini (Pentadbir)</h2>
<ol><li>Tekan <b>Muat naik senarai terkini (PDF)</b> dan pilih fail PDF senarai pembekal.</li>
<li>Semak halaman ringkasan: pembekal dijumpai, baharu, dikeluarkan dan berubah.</li>
<li>Semak tarikh <b>Senarai setakat</b>, kemudian sahkan. Senarai bertukar untuk semua pengguna.</li></ol>
<h2 id="manual">Menambah pembekal secara manual (Pentadbir)</h2>
<ol><li>Tekan <b>Tambah pembekal secara manual</b>.</li>
<li>Isi nama syarikat, digit no. sijil (YSHHB/SP/ sudah ada), tarikh sah dari dan hingga.</li>
<li>Tekan <b>Simpan</b>.</li></ol>
<ul><li>No. sijil atau nama yang sudah ada dalam senarai ditolak dengan amaran.</li>
<li>Pembekal manual ditanda <b>Manual</b> dan boleh disunting atau dibuang. Penapis <b>Ditambah manual</b> memaparkannya sahaja.</li>
<li>Pembekal manual turut digunakan untuk isian automatik. Jika PDF baharu sudah mengandungi no. sijil yang sama, salinan manual dibuang secara automatik.</li></ul>`],
 en:["Supplier list", `<p>The <b>Supplier list</b> menu shows registered suppliers with their certificate numbers and validity. Use the search box (name or certificate no.) and the status filter. Press <b>Copy</b> to copy a certificate number.</p>
<h2 id="auto">Auto-fill</h2>
<p>Under the company name box in a form, press <b>Choose from the list</b>. When a name or certificate no. matches the list, the other box is filled in and a note shows whether the certificate is still valid.</p>
<h2 id="pdf">Uploading the latest list (Admin)</h2>
<ol><li>Press <b>Upload latest list (PDF)</b> and choose the supplier list PDF.</li>
<li>Check the summary page: suppliers found, new, removed and changed.</li>
<li>Check the <b>List as at</b> date, then confirm. The list changes for every user.</li></ol>
<h2 id="manual">Adding a supplier manually (Admin)</h2>
<ol><li>Press <b>Add supplier manually</b>.</li>
<li>Fill in the company name, the certificate no. digits (YSHHB/SP/ is already there), valid-from and until dates.</li>
<li>Press <b>Save</b>.</li></ol>
<ul><li>A certificate no. or name that is already in the list is refused with a warning.</li>
<li>Manual suppliers carry a <b>Manual</b> tag and can be edited or removed. The <b>Added manually</b> filter shows only them.</li>
<li>Manual suppliers also work for auto-fill. If a new PDF already holds the same certificate no., the manual copy is dropped automatically.</li></ul>`]},
{id:"refs", ms:["Senarai Rujukan", `<p>Menu <b>Senarai Rujukan</b> menyimpan nombor rujukan supaya tiada nombor yang sama digunakan dua kali. Terdapat lima tab. Nombor yang anda isi dalam pembelian (Minit Permohonan kepada PPU, Minit Sokongan / T606, Rujukan T-607, serta Surat Setuju Terima dan Penolakan) dimasukkan sendiri ke dalam senarai ini dan ditanda <b>Auto</b>, jadi anda tidak perlu menaipnya semula. Jika nombor yang sama digunakan lebih daripada sekali, amaran ⚠ dipaparkan di bawah nombor itu dalam borang pembelian, semasa menyimpan dan dalam senarai ini. Pembelian tetap boleh disimpan.</p>
<table class="gb-tbl"><thead><tr><th>Tab</th><th>Contoh format</th></tr></thead><tbody>
<tr><td>Minit Permohonan kepada PPU</td><td><code>(37)YSHHB/TM/TAWARAN</code></td></tr>
<tr><td>Minit Sokongan / T-606</td><td><code>(037)YSHHB/TM/TAWARAN/T606</code></td></tr>
<tr><td>Minit Variation Order / T-613</td><td><code>(037)JKT YSHHB/TN/BTM/2026</code></td></tr>
<tr><td>Rujukan T-607</td><td><code>YSHHB/TM/024/2026/154</code></td></tr>
<tr><td>Surat Setuju Terima / Penolakan</td><td><code>(258)YSHHB/TM/TAWARAN(A)-2</code></td></tr></tbody></table>
<ol><li>Pilih tab, kemudian tekan <b>Tambah rujukan</b>. Nombor seterusnya dicadangkan; anda boleh menggantikannya.</li>
<li>Isi tarikh, perkara dan, jika perlu, pembelian yang berkaitan. Tekan <b>Simpan</b>.</li>
<li>Tekan <b>Sunting</b> untuk mengubah atau memadam (tekan dua kali untuk memadam). Tekan <b>Salin</b> untuk menyalin rujukan.</li></ol>
<div class="gb-note warn"><b>Perhatian</b>Jika nombor sudah wujud dalam tab yang sama, amaran “Nombor … sudah wujud” dipaparkan dan rujukan tidak disimpan. Untuk Rujukan T-607, nombor yang sama dibenarkan pada tahun yang berbeza.</div>
<p>Gunakan kotak carian untuk mencari rujukan, perkara atau pembelian.</p>`],
 en:["References", `<p>The <b>References</b> menu stores reference numbers so the same number is never used twice. There are five tabs. Numbers you fill in on a purchase (Application minute to PPU, Support minute / T-606, the T-607 reference, and the Award and reject letters) are added to this list by themselves and marked <b>Auto</b>, so you do not need to type them again. If the same number is used more than once, a ⚠ warning appears under the number in the purchase form, when saving and in this list. The purchase can still be saved.</p>
<table class="gb-tbl"><thead><tr><th>Tab</th><th>Example format</th></tr></thead><tbody>
<tr><td>Application minute to PPU</td><td><code>(37)YSHHB/TM/TAWARAN</code></td></tr>
<tr><td>Support minute / T-606</td><td><code>(037)YSHHB/TM/TAWARAN/T606</code></td></tr>
<tr><td>Variation Order minute / T-613</td><td><code>(037)JKT YSHHB/TN/BTM/2026</code></td></tr>
<tr><td>T-607 reference</td><td><code>YSHHB/TM/024/2026/154</code></td></tr>
<tr><td>Award / Rejection Letters</td><td><code>(258)YSHHB/TM/TAWARAN(A)-2</code></td></tr></tbody></table>
<ol><li>Choose a tab, then press <b>Add reference</b>. The next number is suggested; you can replace it.</li>
<li>Fill in the date, the subject and, if needed, the related purchase. Press <b>Save</b>.</li>
<li>Press <b>Edit</b> to change or delete (press twice to delete). Press <b>Copy</b> to copy the reference.</li></ol>
<div class="gb-note warn"><b>Note</b>If the number already exists in the same tab, the warning “Number … already exists” appears and the reference is not saved. For the T-607 reference, the same number is allowed in a different year.</div>
<p>Use the search box to find a reference, subject or purchase.</p>`]},
{id:"export", ms:["Eksport dan Import", `<ul><li><b>Eksport ke Excel (CSV)</b>: muat turun semua pembelian sebagai fail yang boleh dibuka dalam Excel.</li>
<li><b>Import CSV</b>: pilih fail CSV yang dieksport daripada sistem ini. Sistem menunjukkan berapa pembelian baharu dan berapa akan dikemas kini. Tekan untuk mengesahkan.</li></ul>
<div class="gb-note info"><b>Maklumat</b>Import memerlukan peranan Penyunting atau lebih tinggi. Gunakan fail daripada Eksport supaya semua lajur dikenali.</div>`],
 en:["Export and import", `<ul><li><b>Export to Excel (CSV)</b>: download all purchases as a file you can open in Excel.</li>
<li><b>Import CSV</b>: choose a CSV file that was exported from this system. The system shows how many purchases are new and how many will be updated. Press to confirm.</li></ul>
<div class="gb-note info"><b>Note</b>Importing needs the Editor role or higher. Use a file from Export so every column is recognised.</div>`]}
]},
{id:"admin", ms:"Pentadbiran", en:"Administration", pages:[
{id:"users", ms:["Pengguna", `<p>Menu <b>Pengguna</b> (Pentadbir sahaja) mengurus siapa yang boleh menggunakan sistem.</p>
<ol><li>Cari rakan sekerja dan tambah mereka.</li><li>Pilih peranan: Pemerhati, Penyunting, Pentadbir atau Bos.</li>
<li>Kongsi folder OneDrive sistem dengan mereka: <b>Boleh lihat</b> untuk Pemerhati, <b>Boleh edit</b> untuk Penyunting, Pentadbir dan Bos.</li></ol>
<div class="gb-note tip"><b>Petua</b>Jika pengguna melihat “Anda belum mempunyai akses”, semak bahawa mereka ada dalam senarai dan folder telah dikongsi, kemudian minta mereka memuat semula halaman.</div>`],
 en:["Users", `<p>The <b>Users</b> menu (Admins only) manages who can use the system.</p>
<ol><li>Find a colleague and add them.</li><li>Choose the role: Viewer, Editor, Admin or Boss.</li>
<li>Share the system’s OneDrive folder with them: <b>Can view</b> for Viewers, <b>Can edit</b> for Editors, Admins and Bosses.</li></ol>
<div class="gb-note tip"><b>Tip</b>If a user sees “You do not have access yet”, check that they are in the list and the folder has been shared, then ask them to reload the page.</div>`]},
{id:"settings", ms:["Tetapan (tarikh Hijrah)", `<p>Tarikh Hijrah di kad atas dikira oleh sistem. Jika ia berbeza sehari atau dua daripada pengumuman rasmi, Pentadbir boleh melaraskannya.</p>
<ol><li>Tekan ikon <b>gear</b> pada kotak tarikh Hijrah, atau buka menu <b>Tetapan</b>.</li>
<li>Laraskan sehingga 5 hari ke depan atau ke belakang, atau pilih tarikh Hijrah sebenar.</li>
<li>Tekan <b>Simpan</b>. Semua pengguna melihat tarikh yang sama.</li></ol>
<div class="gb-note info"><b>Maklumat</b>Pengguna lain yang menekan kotak tarikh Hijrah akan melihat mesej bahawa hanya Pentadbir boleh menukarnya.</div>`],
 en:["Settings (Hijri date)", `<p>The Hijri date in the top card is worked out by the system. If it differs by a day or two from the official announcement, an Admin can adjust it.</p>
<ol><li>Press the <b>gear</b> icon on the Hijri date box, or open the <b>Settings</b> menu.</li>
<li>Adjust up to 5 days forward or back, or pick the real Hijri date.</li>
<li>Press <b>Save</b>. Every user sees the same date.</li></ol>
<div class="gb-note info"><b>Note</b>Other users who tap the Hijri date box see a message that only Admins can change it.</div>`]},
{id:"audit", ms:["Log Audit", `<p>Menu <b>Log Audit</b> (Pentadbir) menunjukkan siapa membuat perubahan dan bila. Ia merekod, antaranya, pembelian baharu dan dikemas kini, dokumen dimuat naik, eksport dan import, perubahan senarai pembekal, rujukan dan tetapan.</p>`],
 en:["Audit log", `<p>The <b>Audit log</b> menu (Admin) shows who made a change and when. It records, among others, new and updated purchases, uploaded documents, exports and imports, supplier list changes, references and settings.</p>`]}
]},
{id:"help", ms:"Bantuan", en:"Help", pages:[
{id:"tips", ms:["Petua dan kekunci pintas", `<ul><li><kbd>/</kbd>: terus menaip dalam kotak carian pada halaman Pembelian.</li>
<li><b>BM / EN</b>: tukar bahasa paparan.</li>
<li><b>Butang bulan</b>: tukar mod cerah atau gelap.</li>
<li><b>Pasang Aplikasi</b>: pasang sistem pada telefon atau komputer untuk akses pantas dan skrin penuh.</li>
<li>Perubahan oleh pengguna lain dipaparkan secara automatik.</li>
<li>Pada telefon, butang bulat <b>+</b> menambah pembelian baharu.</li></ul>
<div class="gb-note tip"><b>Petua</b>Gunakan kotak carian di bahagian atas panduan ini untuk mencari mana-mana topik.</div>`],
 en:["Tips and shortcuts", `<ul><li><kbd>/</kbd>: start typing in the search box on the Purchases page.</li>
<li><b>BM / EN</b>: switch the display language.</li>
<li><b>Moon button</b>: switch between light and dark mode.</li>
<li><b>Install app</b>: install the system on a phone or computer for quick, full-screen access.</li>
<li>Changes by other users appear automatically.</li>
<li>On a phone, the round <b>+</b> button adds a new purchase.</li></ul>
<div class="gb-note tip"><b>Tip</b>Use the search box at the top of this guide to find any topic.</div>`]},
{id:"faq", ms:["Soalan lazim", `<h2 id="akses">Saya melihat “Anda belum mempunyai akses”.</h2>
<p>Minta Pentadbir menambah anda dalam <b>Pengguna</b> dan berkongsi folder OneDrive, kemudian muat semula halaman.</p>
<h2 id="tarikh">Tarikh saya ditolak.</h2>
<p>Gunakan format <b>17-Nov-2026</b> dan pastikan tarikh itu wujud. Lihat <b>Menaip tarikh</b>.</p>
<h2 id="kaedah">Kaedah pembelian tidak sepadan dengan jumlah.</h2>
<p>Tekan butang dalam amaran untuk menukar kaedah, atau semak harga dan kuantiti barang.</p>
<h2 id="rujukan">No. rujukan sudah wujud.</h2>
<p>Nombor itu sudah digunakan dalam tab yang sama di <b>Senarai Rujukan</b>. Gunakan nombor lain.</p>
<h2 id="pdf">Muat turun PDF tidak berfungsi.</h2>
<p>Butang PDF memerlukan sambungan internet. Cuba lagi, atau gunakan <b>Cetak</b> atau <b>Muat turun Word</b>.</p>
<h2 id="baca">Dokumen tidak dibaca secara automatik.</h2>
<p>Gunakan fail PDF, Word, JPG atau PNG yang jelas. Fail Word lama (.doc) dan Excel dilampirkan sahaja. Anda masih boleh mengisi maklumat sendiri.</p>
<h2 id="menu">Saya tidak nampak Pengguna, Tetapan atau Log Audit.</h2>
<p>Menu ini untuk Pentadbir sahaja.</p>`],
 en:["FAQ", `<h2 id="akses">I see “You do not have access yet”.</h2>
<p>Ask an Admin to add you under <b>Users</b> and share the OneDrive folder, then reload the page.</p>
<h2 id="tarikh">My date was refused.</h2>
<p>Use the format <b>17-Nov-2026</b> and make sure the date exists. See <b>Entering dates</b>.</p>
<h2 id="kaedah">The purchase method does not match the amount.</h2>
<p>Press the button in the warning to change the method, or check the item prices and quantities.</p>
<h2 id="rujukan">The reference number already exists.</h2>
<p>That number is already used in the same tab of <b>References</b>. Use another number.</p>
<h2 id="pdf">Downloading a PDF does not work.</h2>
<p>The PDF button needs an internet connection. Try again, or use <b>Print</b> or <b>Download Word</b>.</p>
<h2 id="baca">A document was not read automatically.</h2>
<p>Use a clear PDF, Word, JPG or PNG file. Old Word (.doc) and Excel files are attached only. You can still fill in the details yourself.</p>
<h2 id="menu">I cannot see Users, Settings or Audit log.</h2>
<p>These menus are for Admins only.</p>`]}
]}
];
const GUIDE_LOGO = "data:image/webp;base64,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";
let gbCur = "intro", gbQ = "";
const gbLang = ()=>LANG === "en" ? "en" : "ms", gbT = (ms, en)=>gbLang() === "en" ? en : ms;
const gbPages = ()=>GB.flatMap(g=>g.pages.map(p=>({id: p.id, g, ms: p.ms, en: p.en})));
const gbPlain = html=>{ const d = document.createElement("div"); d.innerHTML = html; return (d.textContent || "").replace(/\s+/g, " ").trim(); };
const gbIdx = {};
const gbSearchText = p=>{ const L = gbLang(), k = p.id + L; return gbIdx[k] || (gbIdx[k] = p[L][0] + " " + gbPlain(p[L][1])); };
const GB_SKIP = ["amp", "lt", "gt", "quot", "39"];
const gbTokens = q=>q.toLowerCase().split(/\s+/).filter(t=>t.length >= 2 && !GB_SKIP.includes(t));
const gbRe = toks=>new RegExp("(" + toks.map(t=>t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "gi");
function gbSide(){
  const side = $("#gbSide"), L = gbLang(), q = gbQ.trim();
  if(q.length >= 2){
    const toks = gbTokens(q), hits = [];
    gbPages().forEach(p=>{
      const text = gbSearchText(p), low = text.toLowerCase();
      if(toks.length && toks.every(t=>low.includes(t))){
        const tl = p[L][0].toLowerCase(), score = toks.reduce((a, t)=>a + (tl.includes(t) ? 10 : 0), 0), idx = low.indexOf(toks[0]), st = Math.max(0, idx - 50);
        hits.push({p, score, snip: (st > 0 ? "…" : "") + text.slice(st, st + 140) + (st + 140 < text.length ? "…" : "")});
      }
    });
    hits.sort((a, b)=>b.score - a.score);
    const re = toks.length ? gbRe(toks) : null;
    side.innerHTML = `<p class="gb-gt">${gbT("Hasil carian", "Search results")} (${hits.length})</p>` + (hits.length ? hits.map(h=>`<a href="#" class="gb-hit" data-pg="${h.p.id}"><b>${esc(h.p[L][0])}</b><span>${re ? esc(h.snip).replace(re, "<mark>$1</mark>") : esc(h.snip)}</span></a>`).join("") : `<p class="gb-none">${gbT("Tiada hasil.", "No results.")}</p>`);
    return;
  }
  side.innerHTML = GB.map(g=>`<p class="gb-gt">${esc(g[L])}</p>` + g.pages.map(p=>`<a href="#" data-pg="${p.id}" class="${p.id === gbCur ? "on" : ""}">${esc(p[L][0])}</a>`).join("")).join("");
}
function gbHighlight(root, toks){
  if(!toks.length) return; const re = gbRe(toks), test = new RegExp(re.source, "i"), box = root.querySelector(".gb-content"); if(!box) return;
  const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), nodes = []; while(w.nextNode()) nodes.push(w.currentNode);
  nodes.forEach(n=>{ if(!test.test(n.nodeValue)) return; const sp = document.createElement("span"); sp.innerHTML = esc(n.nodeValue).replace(re, "<mark>$1</mark>"); n.replaceWith(...sp.childNodes); });
}
function gbRender(){
  const L = gbLang(), pgs = gbPages(); let i = pgs.findIndex(p=>p.id === gbCur); if(i < 0){ i = 0; gbCur = pgs[0].id; }
  const p = pgs[i], prev = pgs[i - 1], next = pgs[i + 1];
  $("#manTitle").textContent = gbT("Panduan Pengguna", "User Guide"); $("#gbSub").textContent = gbT("Sistem Pemantauan Pembelian", "Purchase Tracker");
  $("#gbQ").placeholder = gbT("Cari dalam panduan…", "Search the guide…"); $("#gbMenu").setAttribute("aria-label", gbT("Kandungan", "Contents"));
  $("#manPrint").innerHTML = '🖨<span class="gb-lb"> ' + gbT("Cetak", "Print") + "</span>"; $("#manPdf").innerHTML = '⬇<span class="gb-lb"> ' + gbT("Muat turun PDF", "Download PDF") + "</span>"; $("#manPrint").setAttribute("aria-label", gbT("Cetak", "Print")); $("#manPdf").setAttribute("aria-label", gbT("Muat turun PDF", "Download PDF")); $("#manClose").setAttribute("aria-label", gbT("Tutup", "Close"));
  gbSide();
  const art = $("#gbArticle");
  art.innerHTML = `<div class="gb-crumb">${esc(p.g[L])}</div><h1>${esc(p[L][0])}</h1><div class="gb-content">${p[L][1]}</div><nav class="gb-pn">${prev ? `<a href="#" data-pg="${prev.id}" class="prev"><small>← ${gbT("Sebelumnya", "Previous")}</small><b>${esc(prev[L][0])}</b></a>` : "<span></span>"}${next ? `<a href="#" data-pg="${next.id}" class="next"><small>${gbT("Seterusnya", "Next")} →</small><b>${esc(next[L][0])}</b></a>` : "<span></span>"}</nav>`;
  const hs = [...art.querySelectorAll(".gb-content h2")];
  $("#gbToc").innerHTML = hs.length ? `<p class="gb-gt">${gbT("Pada halaman ini", "On this page")}</p>` + hs.map(h=>`<a href="#" data-sec="${h.id}">${esc(h.textContent)}</a>`).join("") : "";
  if(gbQ.trim().length >= 2) gbHighlight(art, gbTokens(gbQ));
  $("#gbMain").scrollTop = 0;
}
function openGuide(id){ try{ $("#gbCrest").src = GUIDE_LOGO; }catch(e){} if(id) gbCur = id; $("#manualDlg").classList.remove("gb-open"); gbRender(); $("#manualDlg").showModal(); }
const gbGo = e=>{ const a = e.target.closest("[data-pg]"); if(!a) return; e.preventDefault(); gbCur = a.dataset.pg; gbRender(); $("#manualDlg").classList.remove("gb-open"); };
$("#gbSide").addEventListener("click", gbGo); $("#gbArticle").addEventListener("click", gbGo);
$("#gbToc").addEventListener("click", e=>{ const a = e.target.closest("[data-sec]"); if(!a) return; e.preventDefault(); const t = document.getElementById(a.dataset.sec); if(t) t.scrollIntoView({behavior: "smooth", block: "start"}); });
$("#gbQ").addEventListener("input", ()=>{ gbQ = $("#gbQ").value; gbSide(); });
$("#gbQ").addEventListener("keydown", e=>{ if(e.key === "Enter"){ e.preventDefault(); const a = $("#gbSide .gb-hit"); if(a) a.click(); } });
$("#gbMenu").onclick = ()=>$("#manualDlg").classList.toggle("gb-open");
{ const al = applyLang; applyLang = function(){ al.apply(this, arguments); try{ if($("#manualDlg").open) gbRender(); }catch(e){} }; }
/* ---------- Who made the purchase ---------- */
function personName(u){
  const n = String((u && u.name) || "").trim(); if(n) return n;
  const em = String((u && (u.email || u.id)) || ""); if(!em) return "";
  return em.split("@")[0].replace(/[._-]+/g, " ").trim().replace(/\b\w/g, c=>c.toUpperCase());
}
const CREATORS = ["ZULFA", "MAHMOUD", "HAJAH AZLENA", "NORALIMIN", "NORAZLINA", "HAJI MOHAMMAD"];
function matchCreator(name){
  const n = String(name || "").trim().toUpperCase(); if(!n) return "";
  return CREATORS.find(c=>n === c || n.startsWith(c + " ")) || String(name).trim();
}
function initByRow(id){
  const row = $("#byRow"), f = $("#frm"); if(!row || !f.createdByName) return;
  const it = id ? items.find(x=>x.id === id) : null, cur = it ? (it.createdBy || "") : matchCreator(personName(me));
  row.hidden = !(isAdmin && typeof col !== "undefined" && col);
  const list = ["", ...CREATORS]; if(cur && !list.includes(cur)) list.splice(1, 0, cur);
  f.createdByName.innerHTML = list.map(n=>`<option value="${esc(n)}">${n ? esc(n) : "- Pilih -"}</option>`).join("");
  f.createdByName.value = cur;
}
{ const od = openDlg; openDlg = function(id, stepK){ const r = od.apply(this, arguments); try{ initByRow(id); }catch(e){} return r; }; }
/* ---------- Two optional upload boxes in the 601 step ---------- */
function s601FilesHTML(holder){
  if(holder) return `<div class="s6files full"><h4>${esc(mnT("601 bertandatangan", "Signed 601"))}</h4><div class="s6f"><p class="s6f-none">${esc(mnT("Taip butiran 601 di atas, cetak, kemudian muat naik 601 yang telah ditandatangani di sini. Fail ini menjadi rujukan untuk pembelian toner.", "Enter the 601 details above, print it, then upload the signed 601 here. This file is the reference for the toner purchases."))}</p>${filesHTML("s601") || `<p class="s6f-none">Tiada fail.</p>`}</div></div>`;
  const box = (k, label, opt, hint)=>`<div class="s6f"><div class="s6f-h"><b>${label}</b>${opt ? ` <small>(pilihan)</small>` : ""}</div>${hint ? `<p class="s6f-none">${hint}</p>` : ""}${filesHTML(k) || `<p class="s6f-none">Tiada fail.</p>`}</div>`;
  return `<div class="s6files full"><h4>Dokumen 601</h4>${box("s601", "Sebutharga", false, "")}${box("req601", "Permintaan daripada E-mel atau Minit", true, "Pilihan. Muat naik e-mel atau minit permintaan jika ada.")}</div>`;
}
/* ---------- Yearly / Monthly Rental ---------- */
const RENTAL_METHOD = "Sewaan";
const RENTAL_HEAD = "2F - Perbelanjaan Berulang-ulang - Penyewaan Komputer dan Alatan Pejabat/Kelas(Sekolah Yayasan)";
const RENTAL_MAIN_FILES = [["rTender", "Dokumen Tender", "Tender Document"], ["rAward", "Surat Setuju Terima kepada Pembekal", "Award Letter to Vendor"], ["rAccept", "Surat Penerimaan daripada Pembekal", "Acceptance Letter From Vendor"], ["rT601", "601 Tender", "601 Tender"], ["rT602", "Tender 602", "Tender 602"], ["rTInd", "Tender Indent", "Tender Indent"], ["rTDO", "Tender Nota Penghantaran (DO)", "Tender Delivery Order"], ["rT607", "T-607 Diluluskan", "Approved 607"]];
const RENTAL_EXISTING = [["rTender", "Dokumen Tender", "Tender Document"], ["rT601", "601 Tender Diluluskan", "Approved 601 Tender"], ["rT602", "602 Tender Diluluskan", "Approved 602 Tender"], ["rT607", "T-607 Diluluskan", "Approved 607"], ["rTInd", "Indent Tender", "Tender Indent"], ["rTDO", "DO Tender", "Tender DO"]];
const RENTAL_PAY_FILES = [["601", "601", "601"], ["min", "Minit", "Minute"], ["602", "602", "602"], ["607", "T-607", "T-607"], ["ind", "Indent", "Indent"], ["do", "Nota Penghantaran (DO)", "Delivery Order"], ["inv", "Invois", "Invoice"]];
const RENTAL_TOP = ["rTender", "rT601"];
const RENTAL_LEGACY = {r601: "601", r602: "602", rIndent: "ind", rDO: "do", rInv: "inv"};
const attachOK = k=>ATTACH_STEPS.includes(k) || /^p\d+_(601|min|602|607|ind|do|inv)$/.test(k) || /^(do|inv)\d+$/.test(k);
let rentalDraft = {}, stagesBackup = {};
function monthNum(ym){ const m = /^(\d{4})-(\d{2})$/.exec(ym || ""); return m ? (+m[1]) * 12 + (+m[2]) - 1 : null; }
function monthStr(n){ return Math.floor(n / 12) + "-" + String(n % 12 + 1).padStart(2, "0"); }
function rentalMonths(r){ const n = Number(r.term) || 0; return r.termUnit === "tahun" ? n * 12 : n; }
function rentalEnd(r){ const s = monthNum(r.start), t = rentalMonths(r); return s != null && t > 0 ? monthStr(s + t - 1) : ""; }
function rentalMonthly(r){
  const o = Number(r.monthlyOverride); if(String(r.monthlyOverride == null ? "" : r.monthlyOverride).trim() !== "" && o > 0) return o;
  const ex = Array.isArray(r.extras) ? r.extras : ((r.otherUnits || r.otherPrice) ? [{units: r.otherUnits, price: r.otherPrice}] : []);
  const sum = (Number(r.laptopUnits) || 0) * (Number(r.laptopPrice) || 0) + (Number(r.desktopUnits) || 0) * (Number(r.desktopPrice) || 0) + ex.reduce((a, x)=>a + (Number(x.units) || 0) * (Number(x.price) || 0), 0);
  return r.priceBasis === "tahun" ? sum / 12 : sum;
}
/* one rental = one purchase; every payment (a month or a few months) has its own references and documents */
function rentalPaymentsOf(r){
  if(Array.isArray(r.payments)) return r.payments;
  return (r.payFrom || r.payTo || r.indentRef || r.doRef || r.invRef) ? [{id: "p1", from: r.payFrom || "", to: r.payTo || "", indentRef: r.indentRef || "", doRef: r.doRef || "", invRef: r.invRef || ""}] : [];
}
function rentalPayMonths(p){ const a = monthNum(p.from), b = monthNum(p.to); return a != null && b != null && b >= a ? b - a + 1 : 0; }
function rentalPayAmount(r, p){ if(r && r.bill) return Math.round((Number(p.amount) || 0) * 100) / 100; return Math.round(rentalMonthly(r) * rentalPayMonths(p) * 100) / 100; }
function rentalYearAmount(r){ if(r && r.bill) return Math.round(rentalPaymentsOf(r).reduce((a, p)=>a + rentalPayAmount(r, p), 0) * 100) / 100; return Math.round(rentalPaymentsOf(r).reduce((a, p)=>a + rentalMonthly(r) * rentalPayMonths(p), 0) * 100) / 100; }
function rentalDefaults(r, year){
  if(r && r.bill) return r.bill === "monthly" ? {from: year + "-01", to: year + "-01"} : {from: year + "-01", to: year + "-12"};
  const s = monthNum(r.start), t = rentalMonths(r), y0 = monthNum(year + "-01"), y1 = y0 + 11;
  if(s == null) return {from: year + "-01", to: year + "-12"};
  const e = t > 0 ? s + t - 1 : y1, a = Math.max(s, y0), b = Math.min(e, y1);
  return b >= a ? {from: monthStr(a), to: monthStr(b)} : {from: "", to: ""};
}
function rentalFlags(r){
  const ps = rentalPaymentsOf(r), P = ps[ps.length - 1];
  if(r.done) return {s601: true, s602: true, t607: true, indent: true, do: true, inv: true};
  if(!P) return {s601: true, s602: false, t607: false, indent: false, do: false, inv: false};
  if(r.bill){ const o6 = P.s601 || {}, q2 = P.s602 || {}, q7 = P.t607 || {}, has = s=>(draftFiles[P.id + "_" + s] || []).length > 0; return {s601: !!(o6.date || has("601")), s602: !!(q2.date || q2.quoteNo || has("602")), t607: !!(q7.ref || q7.date || has("607")), indent: !!P.indentRef || has("ind"), do: !!P.doRef || has("do"), inv: !!P.invRef || has("inv")}; }
  const o2 = P.s602 || {}, o7 = P.t607 || {}, typed = {"602": !!(o2.date || o2.quoteNo || o2.quoteDate || o2.quoteValidity || o2.deliveryTerm), "607": !!(o7.ref || o7.date)};
  const has = s=>(draftFiles[P.id + "_" + s] || []).length > 0 || !!typed[s];
  const inv = !!P.invRef || has("inv"), dO = inv || !!P.doRef || has("do"), indent = dO || !!P.indentRef || has("ind"), t607 = indent || has("607"), s602 = t607 || has("602"), s601 = true;
  return {s601, s602, t607, indent, do: dO, inv};
}
function rentalLoad(it){
  const r = {...(it.rental || {})}, st = it.stages || {};
  if(!Array.isArray(r.extras)){ r.extras = (r.otherName || r.otherUnits || r.otherPrice) ? [{name: r.otherName || "", units: r.otherUnits || "", price: r.otherPrice || ""}] : []; ["otherName", "otherUnits", "otherPrice"].forEach(k=>delete r[k]); }
  RENTAL_MAIN_FILES.forEach(([k])=>draftFiles[k] = (st[k] && st[k].files || []).slice());
  if(Array.isArray(r.payments)){
    r.payments.forEach(p=>RENTAL_PAY_FILES.forEach(([x])=>draftFiles[p.id + "_" + x] = (st[p.id + "_" + x] && st[p.id + "_" + x].files || []).slice()));
  } else if(r.payFrom || r.payTo || r.indentRef || r.doRef || r.invRef || Object.keys(RENTAL_LEGACY).some(k=>st[k] && (st[k].files || []).length)){
    r.payments = [{id: "p1", from: r.payFrom || "", to: r.payTo || "", indentRef: r.indentRef || "", doRef: r.doRef || "", invRef: r.invRef || "", manual: true}];
    RENTAL_PAY_FILES.forEach(([x])=>draftFiles["p1_" + x] = []);
    Object.keys(RENTAL_LEGACY).forEach(k=>{ draftFiles["p1_" + RENTAL_LEGACY[k]] = (st[k] && st[k].files || []).slice(); });
    ["payFrom", "payTo", "indentRef", "doRef", "invRef", "payManual"].forEach(k=>delete r[k]);
  }
  rentalDraft = r;
}
function rentalRead(){
  const box = $("#rentalBox"); if(!box) return null;
  const r = {}; box.querySelectorAll("[data-r]").forEach(el=>{ r[el.dataset.r] = el.type === "checkbox" ? el.checked : el.value.trim(); });
  r.bill = draftBill;
  r.extras = [...box.querySelectorAll(".r-ex")].map(div=>{ const o = {}; div.querySelectorAll("[data-rx]").forEach(el=>{ o[el.dataset.rx] = el.value.trim(); }); return o; });
  r.payments = [...box.querySelectorAll(".r-pay")].map(div=>{
    const p = {id: div.dataset.pid}; div.querySelectorAll("[data-rp]").forEach(el=>{ p[el.dataset.rp] = el.value.trim(); });
    const prev = ((rentalDraft && rentalDraft.payments) || []).find(x=>x.id === p.id) || {};
    div.querySelectorAll("[data-pf]").forEach(el=>{ const [sec, k] = el.dataset.pf.split("."); (p[sec] ||= {})[k] = el.value.trim(); });
    div.querySelectorAll("[data-pfv]").forEach(el=>{ const [sec, k] = el.dataset.pfv.split("."); const o = (p[sec] ||= {}); if(!Array.isArray(o[k])) o[k] = []; if(el.checked) o[k].push(el.value); });
    ["s602", "t607"].forEach(sec=>{ const keep = {}; ["notes", "work"].forEach(k=>{ if(prev[sec] && prev[sec][k] != null) keep[k] = prev[sec][k]; }); if(Object.keys(keep).length) p[sec] = {...keep, ...(p[sec] || {})}; });
    p.manual = !!(div.querySelector('[data-rp="from"]').dataset.manual || div.querySelector('[data-rp="to"]').dataset.manual); return p;
  });
  return r;
}
function rentalApply(d){
  const r = rentalRead() || rentalDraft; rentalDraft = r; d.rental = r;
  const S = {...stagesBackup, ...d.stages}, fl = rentalFlags(r), ps = rentalPaymentsOf(r), P = ps[ps.length - 1] || {}, set = (k, o)=>{ S[k] = {...(S[k] || {}), ...o}; };
  ["s601", "s602", "t607"].forEach(k=>{ if(S[k] && S[k].dateAuto) S[k] = {...S[k], date: "", dateAuto: false}; });
  set("s601", {done: fl.s601}); set("s602", {done: fl.s602}); set("t607", {done: fl.t607});
  set("indent", {done: fl.indent, ref: P.indentRef || ""}); set("do", {done: fl.do, ref: P.doRef || ""}); set("inv", {done: fl.inv, ref: P.invRef || ""});
  const keep = new Set(RENTAL_MAIN_FILES.map(f=>f[0])); ps.forEach(p=>RENTAL_PAY_FILES.forEach(([x])=>keep.add(p.id + "_" + x)));
  Object.keys(S).forEach(k=>{ if((/^p\d+_/.test(k) || (k in RENTAL_LEGACY) || RENTAL_MAIN_FILES.some(f=>f[0] === k)) && !keep.has(k)) delete S[k]; });
  keep.forEach(k=>{ if((draftFiles[k] || []).length) S[k] = {files: draftFiles[k]}; else delete S[k]; });
  d.stages = S;
}
function rentalBackup(d){ if(STAGES.some(s=>d.stages[s.k])) stagesBackup = JSON.parse(JSON.stringify(d.stages)); }
/* the head is found in the budget by its name, so small spelling or spacing differences do not matter */
function rentalHeadInfo(y){ return catHeadInfo("rental", y); }
function rentalHeadFor(y){ const r = rentalHeadInfo(y); return r ? r.h : null; }
/* ---------- Who receives notifications and e-mail (during testing only the people chosen here) ---------- */
function notifyOn(m){ return !!(m && m.notify === true); }
function notifyActive(){ return typeof memCol !== "undefined" && !!memCol; }   // on this device only (no shared list): everyone
function myNotify(){ if(!notifyActive()) return true; if(!me) return false; return notifyOn(members.find(m=>String(m.id).toLowerCase() === String(me.id).toLowerCase())); }
function notifyEmailOk(addr){ if(!notifyActive()) return true; const a = String(addr || "").toLowerCase(); return members.some(m=>String(m.id).toLowerCase() === a && notifyOn(m)); }
{ const b = buildNotes; buildNotes = function(){ return myNotify() ? b.apply(this, arguments) : []; }; }
{ const c = celebrate; celebrate = function(){ if(!myNotify()) return; return c.apply(this, arguments); }; }
async function renderNotify(){
  const host = $("#ntList"); if(!host) return;
  $("#ntIntro").textContent = lt("Pilih siapa yang menerima pemberitahuan dan e-mel daripada sistem. \"Pemberitahuan lain\" ialah loceng pemberitahuan, e-mel pembelian selesai dan e-mel kelulusan. \"Pembelian baharu\" ialah e-mel dan loceng apabila seseorang menambah pembelian baharu (tiada sesiapa menerimanya sehingga pentadbir menandanya). Orang yang tidak ditanda tidak menerima apa-apa.", "Choose who gets notifications and e-mail from the system. \"Other notifications\" covers the bell, the purchase-complete e-mail and the approval e-mails. \"New purchase\" is the e-mail and bell sent when someone adds a new purchase (nobody gets it until an admin ticks them). Anyone not ticked gets nothing.");
  $("#ntSelAll").textContent = lt("Pilih semua", "Select all"); $("#ntSelNone").textContent = lt("Kosongkan semua", "Clear all"); $("#ntTestBtn").textContent = lt("Hantar e-mel ujian kepada saya", "Send me a test e-mail");
  $("#ntNewAll").textContent = lt("Pembelian baharu: pilih semua", "New purchase: select all"); $("#ntNewNone").textContent = lt("Pembelian baharu: kosongkan semua", "New purchase: clear all");
  const ids = members.map(m=>m.id), ps = ids.length && typeof userCap !== "undefined" && userCap ? await userCap.profiles(ids).catch(()=>({})) : {};
  const on = members.filter(notifyOn).length, onNew = members.filter(m=>m.notifyNew === true).length;
  host.innerHTML = (members.length ? "" : `<li class="u-note">${esc(lt("Belum ada pengguna.", "No users yet."))}</li>`) + members.map(m=>{ const pr = ps[m.id] || {}; return `<li data-id="${esc(m.id)}"><img alt="" src="${esc(pr.avatarUrl || "")}"><span class="who"><b>${esc(pr.name || m.id)}</b><small>${esc(m.id)} · ${esc(ROLE_NAME[m.role || "viewer"])}</small></span><label class="chk nt-on"><input type="checkbox" data-nt="${esc(m.id)}" ${notifyOn(m) ? "checked" : ""}> ${esc(lt("Pemberitahuan lain", "Other notifications"))}</label><label class="chk nt-on nt-new"><input type="checkbox" data-ntn="${esc(m.id)}" ${m.notifyNew === true ? "checked" : ""}> ${esc(lt("Pembelian baharu", "New purchase"))}</label></li>`; }).join("") + (members.length ? `<li class="u-note nt-count">${esc(lt(`${on} daripada ${members.length} pengguna menerima pemberitahuan.`, `${on} of ${members.length} users receive notifications.`))}</li><li class="u-note nt-count">${esc(lt(`${onNew} daripada ${members.length} pengguna menerima e-mel pembelian baharu.`, `${onNew} of ${members.length} users receive the new-purchase e-mail.`))}</li>` : "");
  host.querySelectorAll("[data-nt]").forEach(cb=>cb.onchange=async()=>{
    try{ await memCol.doc(cb.dataset.nt).update({notify: cb.checked}); audit("Changed notification recipient", "", (cb.checked ? "on: " : "off: ") + cb.dataset.nt, {target: cb.dataset.nt}); renderNotify(); }
    catch(e){ cb.checked = !cb.checked; toast(lt("Tidak dapat menyimpan. Cuba lagi.", "Could not save. Try again.")); }
  });
}
async function ntSetAll(v){
  if(!notifyActive()) return;
  try{ for(const m of members) if(notifyOn(m) !== v) await memCol.doc(m.id).update({notify: v}); audit("Changed notification recipient", "", v ? "all on" : "all off"); renderNotify(); }
  catch(e){ toast(lt("Tidak dapat menyimpan. Cuba lagi.", "Could not save. Try again.")); }
}
document.querySelectorAll("#usersDlg [data-ut]").forEach(b=>b.addEventListener("click", ()=>{
  document.querySelectorAll("#usersDlg [data-ut]").forEach(x=>x.setAttribute("aria-selected", String(x === b)));
  const n = b.dataset.ut === "notify"; $("#uPaneUsers").hidden = n; $("#uPaneNotify").hidden = !n; if(n) renderNotify();
}));
$("#ntSelAll").addEventListener("click", ()=>ntSetAll(true));
$("#ntSelNone").addEventListener("click", ()=>ntSetAll(false));
$("#ntTestBtn").addEventListener("click", async()=>{
  try{
    const svc = await claude.use("mail"); if(!svc){ toast(lt("E-mel tidak tersedia.", "E-mail is not available.")); return; }
    const r = await svc.send([String(me.id)], "Ujian e-mel / Test e-mail", "Ini ialah e-mel ujian daripada Sistem Pemantauan Pembelian SYSHHB.\nThis is a test e-mail from the SYSHHB Purchase Tracker.");
    if(r.ok) toast(lt("E-mel ujian dihantar kepada anda.", "Test e-mail sent to you."), 5000); else if(r.reason === "consent") saAskMailConsent(svc); else toast(lt("E-mel ujian tidak dapat dihantar.", "The test e-mail could not be sent."));
  }catch(e){ toast(lt("E-mel ujian tidak dapat dihantar.", "The test e-mail could not be sent.")); }
});
{ const rm = renderMembers; renderMembers = async function(){ const v = await rm.apply(this, arguments); try{ const pn = $("#uPaneNotify"); if(pn && !pn.hidden) renderNotify(); }catch(e){} return v; }; }
try{ Object.assign(AUDIT_MS, {"Changed notification recipient":"Menukar penerima pemberitahuan"}); }catch(e){}
/* ---------- E-mail and bell when a NEW purchase is added (recipients chosen by the admin) ---------- */
function notifyNewOn(m){ return !!(m && m.notifyNew === true); }
async function notifyNew(rec){
  try{
    if(!col || !canEdit || !db || !rec || !me) return;
    const doms = cfg("emailDomains", []), ok = a=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(a) && doms.some(d=>a.endsWith(d));
    const to = [...new Set(members.filter(notifyNewOn).map(m=>String(m.id).toLowerCase()))].filter(ok);
    if(!to.length) return;                                   // admin has not chosen anyone yet
    const svc = await claude.use("mail"); if(!svc) return;
    const log = db.collection("mail"), key = "new_" + rec.id;
    const prev = await log.doc(key).get(); if(prev && prev.exists) return;   // never e-mail the same new purchase twice
    await log.doc(key).set({at: Date.now(), by: me.id, to});
    const nm = String(rec.title || "Pembelian").replace(/[\r\n]+/g, " ").slice(0, 150);
    const link = location.origin + location.pathname.replace(/index\.html$/, "") + "#p=" + encodeURIComponent(rec.id);
    const text = [`Salam,`, ``, `Pembelian baharu telah ditambah dalam Sistem Pemantauan Pembelian SYSHHB:`, ``,
      `No. Fail : ${rec.fileNo || "-"}`, `Tajuk    : ${nm}`, `Pemohon  : ${[rec.requester, rec.division].filter(Boolean).join(", ") || "-"}`,
      `Kaedah   : ${METHOD_LABEL[rec.method] || rec.method || "-"}`, `Jumlah   : ${money(bestAmount(rec))}`, `Ditambah oleh: ${rec.createdBy || me.name || me.id}`, ``,
      `Buka dalam sistem: ${link}`, ``, `E-mel ini dihantar secara automatik oleh Sistem Pemantauan Pembelian SYSHHB.`].join("\n");
    const r = await svc.send(to, `Pembelian baharu: ${(rec.fileNo ? rec.fileNo + " - " : "") + nm}`.slice(0, 250), text);
    if(r.ok){ audit("Sent new purchase email", nm, lt(`${to.length} penerima`, `${to.length} recipients`)); toast(lt("E-mel pembelian baharu dihantar.", "New-purchase e-mail sent.")); return; }
    await log.doc(key).delete().catch(()=>{});               // let it try again later
    if(r.reason === "consent") askNewMailConsent(svc, rec.id);
    else toast(lt("E-mel pembelian baharu tidak dapat dihantar.", "The new-purchase e-mail could not be sent."));
  }catch(e){}
}
function askNewMailConsent(svc, id){
  try{ if(sessionStorage.getItem("apt-mail-asked")){ toast(lt("E-mel pembelian baharu tidak dihantar: kebenaran e-mel diperlukan.", "New-purchase e-mail not sent: mail permission is needed.")); return; } sessionStorage.setItem("apt-mail-asked", "1"); }catch(e){}
  if(confirm("Untuk menghantar e-mel pemberitahuan pembelian baharu, sistem memerlukan kebenaran e-mel daripada Microsoft (sekali sahaja). Teruskan?\n\nTo send the new-purchase notification e-mail the system needs mail permission from Microsoft (one time). Continue?")){
    try{ localStorage.setItem("apt-mail-new-pending", id); }catch(e){}
    svc.grant();
  }
}
function newPurchaseNotes(){
  const out = [];
  try{
    if(!notifyActive() || !me) return out;
    const meId = String(me.id).toLowerCase();
    if(!notifyNewOn(members.find(m=>String(m.id).toLowerCase() === meId))) return out;
    const cut = Date.now() - 3*864e5;
    items.forEach(it=>{
      if(!it.created || it.created < cut) return;
      if(String(it.createdByEmail || "").toLowerCase() === meId) return;      // you already know about your own
      if(cancelIdx(it) >= 0 || isComplete(it)) return;
      out.push({id:`${it.id}:new`, kind:"info", item:it.id, pri:60, title:lt("Pembelian baharu", "New purchase"),
        text: lt(`${nameOf(it)}: ditambah oleh ${it.createdBy || it.createdByEmail || "pengguna"}.`, `${nameOf(it)}: added by ${it.createdBy || it.createdByEmail || "a user"}.`)});
    });
  }catch(e){}
  return out;
}
{ const b2 = buildNotes; buildNotes = function(){ return b2.apply(this, arguments).concat(newPurchaseNotes()); }; }
async function ntNewSetAll(v){
  if(!notifyActive()) return;
  try{ for(const m of members) if(notifyNewOn(m) !== v) await memCol.doc(m.id).update({notifyNew: v}); audit("Changed notification recipient", "", v ? "new purchase: all on" : "new purchase: all off"); renderNotify(); }
  catch(e){ toast(lt("Tidak dapat menyimpan. Cuba lagi.", "Could not save. Try again.")); }
}
$("#ntNewAll").addEventListener("click", ()=>ntNewSetAll(true));
$("#ntNewNone").addEventListener("click", ()=>ntNewSetAll(false));
$("#ntList").addEventListener("change", async e=>{
  const cb = e.target && e.target.closest ? e.target.closest("[data-ntn]") : null; if(!cb) return;
  try{ await memCol.doc(cb.dataset.ntn).update({notifyNew: cb.checked}); audit("Changed notification recipient", "", (cb.checked ? "new purchase on: " : "new purchase off: ") + cb.dataset.ntn, {target: cb.dataset.ntn}); renderNotify(); }
  catch(err){ cb.checked = !cb.checked; toast(lt("Tidak dapat menyimpan. Cuba lagi.", "Could not save. Try again.")); }
});
try{ Object.assign(AUDIT_KIND, {"Sent new purchase email":"login"}); Object.assign(AUDIT_MS, {"Sent new purchase email":"E-mel pembelian baharu"}); }catch(e){}
const TELCO_RX = /telefon\s*&\s*kawat/i;
function isTelcoHead(t){ return TELCO_RX.test(String(t || "")); }
function telcoSync(){
  const box = $("#telcoBox"); if(!box) return;
  const on = isTelcoHead($("#budgetHead").value);
  if(!on){ if(draftBill) telcoOther(); draftTelco = ""; }
  box.hidden = !on;
  box.querySelectorAll("[data-tc]").forEach(c=>{ c.checked = c.dataset.tc === draftTelco; c.disabled = !canEdit; });
}
function telcoOther(){
  draftBill = "";
  const f = $("#frm"); if(f.method.value === RENTAL_METHOD){ const t = document.querySelector('#frm .seg[data-pick="method"] [data-v="Terus kepada Pembekal"]'); if(t) t.click(); }
}
document.querySelectorAll("#telcoBox [data-tc]").forEach(c=>c.addEventListener("change", ()=>{
  if(!c.checked){ c.checked = true; return; }
  draftTelco = c.dataset.tc; const f = $("#frm");
  if(draftTelco === "other"){ telcoOther(); refreshSteps(); }
  else {
    draftBill = draftTelco;
    if(f.method.value !== RENTAL_METHOD){ const t = document.querySelector(`#frm .seg[data-pick="method"] [data-v="${RENTAL_METHOD}"]`); if(t) t.click(); }
    const cur = rentalRead() || rentalDraft; if(cur){ cur.bill = draftBill; const p0 = (cur.payments || [])[0]; if(p0) p0.manual = false; }
    refreshSteps();
  }
  telcoSync();
}));
$("#budgetHead").addEventListener("change", telcoSync);
function rentalAuto(){
  if(draftBill){ syncPicks(); return; }
  const f = $("#frm"), y = f.budgetYear.value || curYear(), r = rentalHeadInfo(y);
  f.category.value = "Sekolah";
  const c = "Sekolah";
  buildBudgetSelect(r ? r.h.t : (c === "Sekolah" ? RENTAL_HEAD : ""));
  if(f.approvedBudget && r && !String(f.approvedBudget.value).trim()) f.approvedBudget.value = r.h.amt;
  $("#budgetHead").dispatchEvent(new Event("change")); syncPicks();
}
function rentalHint(){
  if(draftBill) return esc(mnT("Bil langganan Telefon & Kawat (" + (draftBill === "monthly" ? "bulanan" : "tahunan") + "). Setiap bayaran bermula dari 601.", "Telephone & Wire leasing bill (" + draftBill + "). Every payment starts from 601."));
  const y = ($("#frm").budgetYear && $("#frm").budgetYear.value) || curYear(), base = mnT("Tajuk perbelanjaan Penyewaan dipilih secara automatik (2F Sekolah sahaja). Butiran sewaan dipaparkan di bawah.", "The Rental expenditure head is the 2F School head. Rental details are shown below.");
  if(rentalHeadFor(y)) return esc(base);
  return esc(base) + ` <span class="r-warn">⚠ ${esc(mnT("Tajuk ini belum ada dalam bajet " + y + ".", "This head is not in the " + y + " budget yet."))}</span> ` + (canBudget() ? `<button type="button" class="mini" data-addhead="1">${esc(mnT("Tambah ke bajet", "Add to budget"))}</button>` : esc(mnT("Minta Pentadbir tambahnya dalam Urus bajet.", "Ask an Admin to add it in Manage budget.")));
}
$("#methodHint").addEventListener("click", async e=>{
  const b = e.target.closest ? e.target.closest("[data-addhead]") : null; if(!b) return;
  const y = $("#frm").budgetYear.value || curYear(); if(!BUDGETS[y]) BUDGETS[y] = {Sekolah: [], Office: []}; if(!BUDGETS[y].Sekolah) BUDGETS[y].Sekolah = []; if(!BUDGETS[y].Office) BUDGETS[y].Office = [];
  if(!rentalHeadFor(y)) BUDGETS[y].Sekolah.push({t: RENTAL_HEAD, amt: 0});
  try{ await saveBudgets(); }catch(err){}
  rentalAuto(); toast(mnT("Tajuk ditambah ke bajet " + y + ". Kemas kini anggarannya di Urus bajet.", "Head added to the " + y + " budget. Update its amount in Manage budget."), 5000);
});
function rentalCardLines(it){
  const r = it.rental || {}, e = rentalEnd(r), out = [], ps = rentalPaymentsOf(r);
  if(r.start) out.push([mnT("Sewaan", "Rental"), mnMonthTxt(r.start) + (e ? " " + mnT("hingga", "to") + " " + mnMonthTxt(e) : "") + (rentalMonths(r) ? " (" + rentalMonths(r) + " " + mnT("bulan", "months") + ")" : "")]);
  if(ps.length){
    const from = ps.map(p=>p.from).filter(Boolean).sort()[0], to = ps.map(p=>p.to).filter(Boolean).sort().slice(-1)[0], mo = ps.reduce((a, p)=>a + rentalPayMonths(p), 0);
    out.push([mnT("Bayaran", "Payments"), ps.length + " " + mnT("bayaran", ps.length === 1 ? "payment" : "payments") + (from && to ? ": " + mnMonthTxt(from) + " " + mnT("hingga", "to") + " " + mnMonthTxt(to) : "") + " (" + mo + " " + mnT("bulan", "months") + ")"]);
  }
  return out;
}
function rentalPayHTML(p, i, bill){
  p = {...p, bill: bill || ""};
  const man = p.manual ? ' data-manual="1"' : "", inp = (k, type)=>`<input type="${type || "text"}" data-rp="${k}" value="${esc(p[k] || "")}"${(k === "from" || k === "to") ? man : ""}>`;
  const pf = (sec, k, type, ph)=>`<input type="${type || "text"}" data-pf="${sec}.${k}" value="${esc(((p[sec] || {})[k]) || "")}" placeholder="${esc(ph || "")}">`;
  const file = ([x, ms, en])=>`<div class="s6f"><div class="s6f-h"><b>${esc(mnT(ms, en))}</b></div>${filesHTML(p.id + "_" + x) || `<p class="s6f-none">Tiada fail.</p>`}</div>`;
  const T7 = STAGES.find(s=>s.k === "t607").fields.find(f=>f.k === "docs"), d7 = Array.isArray((p.t607 || {}).docs) ? p.t607.docs : [];
  const pbtn = f=>`<button type="button" class="btn mini r-print" data-rprint="${f}">${esc(f === "601" ? mnT("Cetak Borang 601", "Print Form 601") : mnT(f === "602" ? "Cetak Borang 602" : "Cetak T-607", f === "602" ? "Print Form 602" : "Print T-607"))}</button>`;
  return `<div class="r-pay" data-pid="${esc(p.id)}">
    <div class="r-pay-h"><b>${esc(mnT("Bayaran", "Payment"))} ${i + 1}</b><button type="button" class="mini r-pay-del" aria-label="${esc(mnT("Buang bayaran ini", "Remove this payment"))}">✕</button></div>
    <div class="r-grid">
      <label class="f">${p.bill ? esc(mnT("Bayaran bil dari bulan", "Bill payment from month")) : "Bayaran sewaan dari bulan"}${inp("from", "month")}</label>
      <label class="f">${p.bill ? esc(mnT("hingga bulan (sama jika bulanan)", "to month (same if monthly)")) : "hingga bulan (ikut invois pembekal)"}${inp("to", "month")}</label>
      ${p.bill ? `<label class="f full">${esc(mnT("Jumlah bil (B$)", "Bill amount (B$)"))}<input type="number" min="0" step="any" inputmode="decimal" data-rp="amount" value="${esc(p.amount || "")}"></label>` : ""}
      <div class="r-psum full"></div>
    </div>
    ${p.bill ? `<div class="r-sec"><div class="r-sec-h"><b>${esc(mnT("Invois (diterima daripada pembekal dahulu)", "Invoice (received from the supplier first)"))}</b></div><div class="r-grid">
      <label class="f">${esc(mnT("Rujukan Invois", "Invoice reference"))}${inp("invRef")}</label>
      <label class="f">${esc(mnT("Tarikh invois diterima", "Date invoice received"))}${pf("inv", "date", "date")}</label></div>${file(RENTAL_PAY_FILES[6])}</div>` : ""}
    ${p.bill ? `<div class="r-sec"><div class="r-sec-h"><b>601</b>${pbtn("601")}</div><div class="r-grid">
      <label class="f">${esc(mnT("Tarikh 601", "601 date"))}${pf("s601", "date", "date")}</label>
      <label class="f">${esc(mnT("Ulasan mengenai keperluan", "Note on the requirement"))}${pf("s601", "note")}</label></div>${file(RENTAL_PAY_FILES[0])}</div>` : ""}
    <div class="r-sec"><div class="r-sec-h"><b>${esc(mnT("Minit", "Minute"))}</b></div><div class="r-grid">
      <label class="f">${esc(mnT("No. Rujukan Minit", "Minute reference no."))}${pf("minit", "ref")}</label>
      <label class="f">${esc(mnT("Tarikh Minit", "Minute date"))}${pf("minit", "date", "date")}</label>
      <label class="f full">${esc(mnT("Catatan", "Note"))}${pf("minit", "note")}</label></div></div>
    <div class="r-sec"><div class="r-sec-h"><b>602</b>${pbtn("602")}</div><div class="r-grid">
      <label class="f">${esc(mnT("Tarikh 602", "602 date"))}${pf("s602", "date", "date")}</label>
      <label class="f">${esc(mnT("No. Sebutharga", "Quotation no."))}${pf("s602", "quoteNo")}</label>
      <label class="f">${esc(mnT("Tarikh Sebutharga", "Quotation date"))}${pf("s602", "quoteDate", "date")}</label>
      <label class="f">${esc(mnT("Tempoh Sah Laku Sebutharga", "Quotation validity"))}${pf("s602", "quoteValidity", "text", "cth. 2 Minggu")}</label>
      <label class="f">${esc(mnT("Harga sebutharga yang disokong (B$), ikut bayaran", "Supported quotation price (B$), from the payment"))}<input type="text" class="r-amt" readonly value=""></label>
      <label class="f">${esc(mnT("Tempoh Siap / Pembekalan", "Delivery term"))}${pf("s602", "deliveryTerm", "text", "cth. Instock")}</label></div></div>
    <div class="r-sec"><div class="r-sec-h"><b>T-607</b>${pbtn("607")}</div><div class="r-grid">
      <label class="f">${esc(mnT("Rujukan", "Reference"))}${pf("t607", "ref", "text", "cth. YSHHB/TM/024/2026/125")}</label>
      <label class="f">${esc(mnT("Tarikh", "Date"))}${pf("t607", "date", "date")}</label>
      <div class="f full r-docs"><span>${esc(mnT("Dokumen yang disertakan", "Documents attached"))}</span>${T7.options.map(o=>`<label class="chk"><input type="checkbox" data-pfv="t607.docs" value="${esc(o)}"${d7.includes(o) ? " checked" : ""}> ${esc((T7.labels && T7.labels[o]) || o)}</label>`).join("")}</div></div></div>
    <div class="r-grid" style="margin-top:10px">
      <label class="f">Rujukan Indent${inp("indentRef")}</label>
      <label class="f">Rujukan Delivery Order${inp("doRef")}</label>
      ${p.bill ? "" : `<label class="f">Rujukan Invois${inp("invRef")}</label>`}
    </div>
    <div class="s6files">${RENTAL_PAY_FILES.filter(f=>["ind", "do", "inv"].includes(f[0]) && !(p.bill && f[0] === "inv")).map(file).join("")}</div>
  </div>`;
}
function rentalHTML(it){
  const r = it.rental || {}, opt = (list, cur)=>list.map(([v, t])=>`<option value="${esc(v)}"${v === (cur || list[0][0]) ? " selected" : ""}>${esc(t)}</option>`).join("");
  const inp = (k, ph, type)=>`<input type="${type || "number"}" ${type ? "" : 'min="0" step="any" inputmode="decimal"'} data-r="${k}" value="${esc(r[k] ?? "")}" placeholder="${esc(ph || "")}">`;
  const file = ([k, ms, en])=>`<div class="s6f"><div class="s6f-h"><b>${esc(mnT(ms, en))}</b></div>${filesHTML(k) || `<p class="s6f-none">Tiada fail.</p>`}</div>`;
  const pays = rentalPaymentsOf(r).length ? rentalPaymentsOf(r) : [{id: "p1"}];
  const exs = Array.isArray(r.extras) && r.extras.length ? r.extras : ((r.otherName || r.otherUnits || r.otherPrice) ? [{name: r.otherName || "", units: r.otherUnits || "", price: r.otherPrice || ""}] : [{}]);
  const exRow = x=>`<div class="r-ur r-ex"><input type="text" data-rx="name" list="rItems" value="${esc(x.name || "")}" placeholder="${esc(mnT("Barang lain (cth. Monitor)", "Other item (e.g. Monitor)"))}"><input type="number" min="0" step="any" inputmode="decimal" data-rx="units" value="${esc(x.units || "")}" placeholder="0"><input type="number" min="0" step="any" inputmode="decimal" data-rx="price" value="${esc(x.price || "")}" placeholder="0.00"><button type="button" class="mini r-ex-del" aria-label="${esc(mnT("Buang barang ini", "Remove this item"))}">✕</button></div>`;
  const top = RENTAL_MAIN_FILES.filter(f=>RENTAL_TOP.includes(f[0])), more = RENTAL_MAIN_FILES.filter(f=>!RENTAL_TOP.includes(f[0]));
  const existing = it.leaseKind === "existing", exKeys = RENTAL_EXISTING.map(x=>x[0]);
  const docsBlock = existing
    ? `<div class="minit-box"><strong>${esc(mnT("Dokumen sewaan sedia ada", "Existing lease documents"))}</strong><p class="r-note">${esc(mnT("Sewaan ini sudah berjalan sejak tahun-tahun lepas, jadi tiada proses tender atau 601 baharu dan jumlah keseluruhan sewaan tidak dimasukkan ke bajet tahun ini. Hanya bayaran yang dibuat pada tahun ini dikira. Muat naik dokumen yang telah diluluskan di bawah.", "This lease has been running since earlier years, so there is no new tender or 601 process and the whole lease is not counted in this year's budget. Only payments made this year are counted. Upload the approved documents below."))}</p><div class="s6files">${RENTAL_EXISTING.map(file).join("")}</div><details class="r-more"><summary>${esc(mnT("Dokumen lain (pilihan)", "Other documents (optional)"))}</summary><div class="s6files">${RENTAL_MAIN_FILES.filter(f=>!exKeys.includes(f[0])).map(file).join("")}</div></details></div>`
    : `<details class="r-more"><summary>${esc(mnT("Dokumen tender lama / lain (pilihan)", "Older / other tender documents (optional)"))}</summary><div class="s6files">${RENTAL_MAIN_FILES.map(file).join("")}</div></details>`;
  if(r.bill){
    return `<div class="minit-box rental-box" id="rentalBox">
    <strong>${esc(r.bill === "monthly" ? "Monthly Leasing" : "Yearly Leasing")} (${esc(mnT("Telefon & Kawat", "Telephone & Wire"))})</strong>
    <p class="r-note">${esc(mnT("Bil langganan seperti talian tetap (landline). Setiap bayaran melalui langkah penuh: 601, Minit, 602, T-607, Indent, Delivery Order dan Invois. Tambah satu bayaran untuk setiap bil.", "A leasing bill such as a landline. Every payment goes through the full steps: 601, Minute, 602, T-607, Indent, Delivery Order and Invoice. Add one payment for each bill."))}</p>
    <div class="r-grid">
      <label class="f">${esc(mnT("Nama Syarikat (Pembekal)", "Company (Supplier)"))}<input name="supplier" value="${esc(it.supplier || "")}"></label>
      <label class="f">${esc(mnT("No Sijil Pembekal", "Supplier certificate no."))}<input name="supplierCert" placeholder="cth. YSHHB/SP/260017" value="${esc(it.supplierCert || CERT_PREFIX)}"></label>
      <label class="f full">${esc(mnT("Perkhidmatan / No. akaun", "Service / account no."))}${inp("account", "cth. talian 2xxxxxx", "text")}</label>
      <label class="f full">Catatan${inp("notes", "", "text")}</label>
      <div class="r-sum full" id="rSum" aria-live="polite"></div>
    </div>
    <h4 class="r-h">${esc(mnT("Bayaran (bermula dari 601)", "Payments (start from 601)"))}</h4>
    <div id="rPays">${pays.map((p, i)=>rentalPayHTML(p, i, r.bill)).join("")}</div>
    <button type="button" class="btn r-add" id="rAddPay">${esc(mnT("+ Tambah bayaran", "+ Add payment"))}</button>
    <label class="chk r-done"><input type="checkbox" data-r="done"${r.done ? " checked" : ""}> Selesai</label>
    <div class="items-slot" hidden></div>
  </div>`;
  }
  return `${docsBlock}
  <div class="minit-box rental-box" id="rentalBox">
    <strong>Sewaan Tahunan / Bulanan</strong>
    <p class="r-note">Tajuk perbelanjaan 2F dipilih secara automatik. Isi butiran sewaan di bawah. Sewaan boleh sudah bermula pada tahun lepas atau sedang berjalan.</p>
    <div class="r-grid">
      <label class="f">Jenis sewaan<select data-r="type">${opt([["Laptop", "Laptop"], ["Desktop", "Desktop"], ["Laptop dan Desktop", "Laptop dan Desktop"], ["Mesin Fotostat", "Mesin Fotostat"], ["Lain-lain", "Lain-lain"]], r.type)}</select></label>
      <label class="f">Sewaan bermula (bulan)<input type="month" data-r="start" value="${esc(r.start || "")}"></label>
      <label class="f">Tempoh sewaan<span class="r-two">${inp("term", "cth. 3")}<select data-r="termUnit">${opt([["tahun", "Tahun"], ["bulan", "Bulan"]], r.termUnit)}</select></span></label>
      <div class="r-units full"><div class="r-uh"><span></span><span>Bilangan unit</span><span>Harga seunit (B$)</span><span></span></div>
        <div class="r-ur"><b>Laptop</b>${inp("laptopUnits", "0")}${inp("laptopPrice", "0.00")}<span></span></div>
        <div class="r-ur"><b>Desktop</b>${inp("desktopUnits", "0")}${inp("desktopPrice", "0.00")}<span></span></div>
        ${exs.map(exRow).join("")}
        <div><button type="button" class="btn r-addex" id="rAddEx">${esc(mnT("+ Tambah barang", "+ Add item"))}</button></div>
        <datalist id="rItems">${mnT(["Monitor", "Headset", "Pencetak (Printer)", "Mesin Fotostat", "Pengimbas (Scanner)", "Projektor", "Papan Kekunci", "Tetikus"], ["Monitor", "Headset", "Printer", "Photocopy Machine", "Scanner", "Projector", "Keyboard", "Mouse"]).map(n=>`<option value="${esc(n)}">`).join("")}</datalist></div>
      <label class="f">Harga seunit ialah harga<select data-r="priceBasis">${opt([["bulan", "sebulan"], ["tahun", "setahun"]], r.priceBasis)}</select></label>
      <label class="f">Jumlah sewaan sebulan (taip sendiri jika berbeza)${inp("monthlyOverride", "Dikira sendiri")}</label>
      <label class="f">${esc(mnT("Nama Syarikat (Pembekal)", "Company (Supplier)"))}<input name="supplier" value="${esc(it.supplier || "")}"></label>
      <label class="f">${esc(mnT("No Sijil Pembekal", "Supplier certificate no."))}<input name="supplierCert" placeholder="cth. YSHHB/SP/260017" value="${esc(it.supplierCert || CERT_PREFIX)}"></label>
      <label class="f full">Catatan${inp("notes", "", "text")}</label>
      <div class="r-sum full" id="rSum" aria-live="polite"></div>
    </div>
    <h4 class="r-h">${esc(existing ? mnT("Bayaran tahun ini (bulanan / suku tahunan: ke-1, ke-2, ke-3, ke-4 dan seterusnya)", "This year's payments (monthly / quarterly: 1st, 2nd, 3rd, 4th and so on)") : mnT("Bayaran (mula dari 602)", "Payments (start from 602)"))}</h4>
    <div id="rPays">${pays.map((p, i)=>rentalPayHTML(p, i, r.bill)).join("")}</div>
    <button type="button" class="btn r-add" id="rAddPay">${esc(mnT("+ Tambah bayaran", "+ Add payment"))}</button>
    <label class="chk r-done"><input type="checkbox" data-r="done"${r.done ? " checked" : ""}> Selesai</label>
    <div class="items-slot" hidden></div>
  </div>`;
}
function rentalUpdate(){
  const box = $("#rentalBox"); if(!box) return;
  const y = ($("#frm").budgetYear && $("#frm").budgetYear.value) || curYear();
  let r = rentalRead();
  const p0 = box.querySelector(".r-pay");
  if(p0 && !r.payments[0].manual){ const d = rentalDefaults(r, y), f0 = p0.querySelector('[data-rp="from"]'), t0 = p0.querySelector('[data-rp="to"]'); if(f0.value !== d.from) f0.value = d.from; if(t0.value !== d.to) t0.value = d.to; r = rentalRead(); }
  if(r.bill){
    const ps = r.payments, tot = ps.reduce((a, p)=>a + rentalPayAmount(r, p), 0), warns = [];
    const y0 = monthNum(y + "-01"), y1 = monthNum(y + "-12"), used = ps.filter(p=>rentalPayMonths(p) > 0).sort((a, b)=>monthNum(a.from) - monthNum(b.from));
    if(used.some(p=>monthNum(p.from) < y0 || monthNum(p.to) > y1)) warns.push(mnT("Ada bulan bayaran di luar tahun bajet " + y + ".", "Some payment months are outside budget year " + y + "."));
    if(used.some((p, i)=>i > 0 && monthNum(p.from) <= monthNum(used[i - 1].to))) warns.push(mnT("Bulan bayaran bertindih antara dua bayaran.", "Payment months overlap between two payments."));
    $("#rSum").innerHTML = `<div><b>${mnT("Jumlah bayaran dalam tahun bajet", "Total payments in budget year")} ${esc(y)}:</b> ${ps.length} ${mnT("bayaran", ps.length === 1 ? "payment" : "payments")} = <b>${money(tot)}</b></div>` + warns.map(w=>`<div class="r-warn">⚠ ${esc(w)}</div>`).join("");
    box.querySelectorAll(".r-pay").forEach((div, i)=>{ const p = ps[i], m = rentalPayMonths(p), a = div.querySelector(".r-amt"); if(a) a.value = Number(p.amount) ? money(rentalPayAmount(r, p)) : "";
      div.querySelector(".r-psum").textContent = m ? `${mnMonthTxt(p.from)}${m > 1 ? " " + mnT("hingga", "to") + " " + mnMonthTxt(p.to) : ""} = ${money(rentalPayAmount(r, p))}` : mnT("Isi bulan bayaran.", "Fill in the payment months."); });
    return;
  }
  const mo = rentalMonthly(r), ps = r.payments, term = rentalMonths(r), end = rentalEnd(r), s = monthNum(r.start), e = monthNum(end), cm = monthNum(today().slice(0, 7)), lines = [], warns = [];
  if(s != null && term > 0){
    const st = cm < s ? mnT("Belum bermula", "Not started yet") : cm > e ? mnT("Telah tamat", "Ended") : mnT(`Sedang berjalan: bulan ke-${cm - s + 1} daripada ${term}, baki ${e - cm} bulan`, `Running: month ${cm - s + 1} of ${term}, ${e - cm} ${e - cm === 1 ? "month" : "months"} left`);
    lines.push(`<div><b>${mnT("Sewaan", "Rental")}:</b> ${mnMonthTxt(r.start)} ${mnT("hingga", "to")} ${mnMonthTxt(end)} (${term} ${mnT("bulan", "months")}). ${st}.</div>`);
  } else lines.push(`<div>${mnT("Isi bulan mula dan tempoh sewaan.", "Fill in the start month and the rental period.")}</div>`);
  { const parts = [["Laptop", r.laptopUnits], ["Desktop", r.desktopUnits]].concat((r.extras || []).map(x=>[x.name, x.units])).filter(([n, u])=>n && Number(u) > 0).map(([n, u])=>`${esc(n)} ${esc(u)}`); if(parts.length) lines.push(`<div><b>${mnT("Unit", "Units")}:</b> ${parts.join(", ")}</div>`); }
  lines.push(`<div><b>${mnT("Jumlah sewaan sebulan", "Monthly rental total")}:</b> ${money(mo)} &nbsp; <b>${mnT("Harga setahun (12 bulan)", "Yearly price (12 months)")}:</b> ${money(mo * 12)}${term ? " &nbsp; <b>" + mnT("Seluruh tempoh", "Whole period") + ":</b> " + money(mo * term) : ""}</div>`);
  const totM = ps.reduce((a, p)=>a + rentalPayMonths(p), 0), totA = ps.reduce((a, p)=>a + rentalPayAmount(r, p), 0);
  lines.push(`<div><b>${mnT("Jumlah bayaran dalam tahun bajet", "Total payments in budget year")} ${esc(y)}:</b> ${ps.length} ${mnT("bayaran", ps.length === 1 ? "payment" : "payments")}, ${totM} ${mnT("bulan", totM === 1 ? "month" : "months")} = <b>${money(totA)}</b></div>`);
  const y0 = monthNum(y + "-01"), y1 = monthNum(y + "-12"), used = ps.filter(p=>rentalPayMonths(p) > 0).sort((a, b)=>monthNum(a.from) - monthNum(b.from));
  if(totM === 0) warns.push(mnT("Tiada bulan bayaran dalam tahun bajet ini. Semak bulan mula sewaan atau tahun bajet.", "No payment months in this budget year. Check the start month or the budget year."));
  if(used.some(p=>s != null && term > 0 && (monthNum(p.from) < s || monthNum(p.to) > e))) warns.push(mnT("Ada bulan bayaran di luar tempoh sewaan.", "Some payment months are outside the rental period."));
  if(used.some(p=>monthNum(p.from) < y0 || monthNum(p.to) > y1)) warns.push(mnT("Ada bulan bayaran di luar tahun bajet " + y + ".", "Some payment months are outside budget year " + y + "."));
  if(used.some((p, i)=>i > 0 && monthNum(p.from) <= monthNum(used[i - 1].to))) warns.push(mnT("Bulan bayaran bertindih antara dua bayaran.", "Payment months overlap between two payments."));
  warns.forEach(w=>lines.push(`<div class="r-warn">⚠ ${esc(w)}</div>`));
  $("#rSum").innerHTML = lines.join("");
  box.querySelectorAll(".r-pay").forEach((div, i)=>{
    const p = ps[i], m = rentalPayMonths(p);
    { const a = div.querySelector(".r-amt"); if(a) a.value = m ? money(rentalPayAmount(r, p)) : ""; }
    div.querySelector(".r-psum").textContent = m ? `${m} ${mnT("bulan", "months")} (${mnMonthTxt(p.from)} ${mnT("hingga", "to")} ${mnMonthTxt(p.to)}) = ${money(rentalPayAmount(r, p))}` : mnT("Isi bulan bayaran.", "Fill in the payment months.");
  });
}
function rentalRerender(r){ rentalDraft = r; const f = $("#frm"); $("#steps").innerHTML = stepsHTML({method: RENTAL_METHOD, tenderFirst: curTenderFirst(), next: draftNext || "Sewaan", leaseKind: draftKind, stages: readSteps(), rental: r, supplier: f.supplier ? f.supplier.value : "", supplierCert: f.supplierCert ? f.supplierCert.value : ""}); wireSteps(); }
function rentalAddPay(){
  const r = rentalRead(); if(!r) return;
  const last = r.payments[r.payments.length - 1], y = ($("#frm").budgetYear && $("#frm").budgetYear.value) || curYear();
  let from = "", to = "";
  if(last && monthNum(last.to) != null){ const len = rentalPayMonths(last) || 1, a = monthNum(last.to) + 1; from = monthStr(a); to = monthStr(a + len - 1); }
  else { const d = rentalDefaults(r, y); from = d.from; to = d.to; }
  const id = "p" + (Math.max(0, ...r.payments.map(p=>+String(p.id).replace(/\D/g, "") || 0)) + 1);
  r.payments.push({id, from, to, indentRef: "", doRef: "", invRef: "", manual: true});
  RENTAL_PAY_FILES.forEach(([x])=>draftFiles[id + "_" + x] = []);
  rentalRerender(r);
  const cards = document.querySelectorAll("#rentalBox .r-pay"); if(cards.length) cards[cards.length - 1].scrollIntoView({block: "center"});
}
function rentalWire(){
  const box = $("#rentalBox"); if(!box) return;
  box.querySelectorAll("[data-r], [data-rp], [data-rx], [data-pf], [data-pfv]").forEach(el=>{
    const h = ()=>{ if(el.dataset.rp === "from" || el.dataset.rp === "to") el.dataset.manual = "1"; rentalUpdate(); };
    el.addEventListener("input", h); el.addEventListener("change", h);
  });
  box.querySelectorAll("[data-rprint]").forEach(b=>b.onclick = ()=>b.dataset.rprint === "601" ? openPrint601Pay(b.closest(".r-pay").dataset.pid) : openPrint(b.dataset.rprint, b.closest(".r-pay").dataset.pid));
  const add = $("#rAddPay"); if(add) add.onclick = rentalAddPay;
  const addEx = $("#rAddEx"); if(addEx) addEx.onclick = ()=>{ const r = rentalRead(); r.extras.push({name: "", units: "", price: ""}); rentalRerender(r); const rows = document.querySelectorAll("#rentalBox .r-ex"); if(rows.length) rows[rows.length - 1].querySelector("input").focus(); };
  box.querySelectorAll(".r-ex-del").forEach((btn, i)=>btn.onclick = ()=>{ const r = rentalRead(); r.extras.splice(i, 1); rentalRerender(r); });
  box.querySelectorAll(".r-pay-del").forEach(btn=>btn.onclick = ()=>{
    if(!btn.dataset.armed){ btn.dataset.armed = "1"; btn.textContent = mnT("Klik sekali lagi", "Click again"); setTimeout(()=>{ delete btn.dataset.armed; btn.textContent = "✕"; }, 4000); return; }
    const r = rentalRead(), id = btn.closest(".r-pay").dataset.pid; r.payments = r.payments.filter(p=>p.id !== id);
    RENTAL_PAY_FILES.forEach(([x])=>delete draftFiles[id + "_" + x]); rentalRerender(r);
  });
  rentalUpdate();
}
$("#budgetYear").addEventListener("change", ()=>{ try{ if($("#frm").method.value === TONER_METHOD){ const cur = $("#budgetHead").value; if(!cur || /perbelanjaan\s*pejabat/i.test(cur)) headSync(); } }catch(e){} try{ if($("#frm").method.value === RENTAL_METHOD){ const cur = $("#budgetHead").value; if(!cur || /penyewaan/i.test(cur)){ const h = rentalHeadFor($("#frm").budgetYear.value); buildBudgetSelect(h ? h.t : RENTAL_HEAD); $("#budgetHead").dispatchEvent(new Event("change")); } syncPicks(); rentalUpdate(); } }catch(e){} });
/* ---------- GitBook-style sidebar: group headings and a search box ---------- */
(function(){
  const nav = document.querySelector("#sideNav .actions"); if(!nav) return;
  const grp = (txt, id)=>{ const d = document.createElement("div"); d.className = "nav-grp"; d.id = id; d.textContent = txt; return d; };
  const sb = document.createElement("button"); sb.type = "button"; sb.className = "sb-search"; sb.id = "sbSearch";
  sb.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg><span>Cari pembelian…</span><kbd>/</kbd>';
  nav.insertBefore(sb, nav.firstChild);
  const G = {gHome: ["navList", "Menu utama"], gFin: ["navBud", "Kewangan"], gList: ["navMn", "Senarai"], gAdm: ["btnAudit", "Pentadbiran"], gHelp: ["btnManual", "Bantuan"]};
  Object.keys(G).forEach(id=>nav.appendChild(grp(G[id][1], id)));
  sb.onclick = ()=>{ document.body.classList.remove("nav-open"); const d = document.getElementById("dashQ"); if(d) d.click(); };
  window.gbNavSync = ()=>{
    Object.keys(G).forEach(id=>{ const h = document.getElementById(id), b = document.getElementById(G[id][0]); if(h && b && b.parentNode === nav) nav.insertBefore(h, b); });
    const g = document.getElementById("gAdm"); if(g) g.hidden = ["btnAudit", "btnUsers", "btnSettings"].every(id=>{ const b = document.getElementById(id); return !b || b.hidden; });
  };
  gbNavSync(); setTimeout(gbNavSync, 400); setTimeout(gbNavSync, 1500);
})();
{ const am = applyMode; applyMode = function(){ const r = am.apply(this, arguments); try{ gbNavSync(); }catch(e){} return r; }; }
/* ---------- Closed and open tender ticks in the Advert box: only one of the two, and no text is put in "Diiklankan di" ---------- */
document.addEventListener("change", e=>{
  const c = e.target.closest ? e.target.closest('[data-f="closed"], [data-f="openTender"]') : null; if(!c || !c.checked) return;
  const other = c.closest(".step").querySelector(c.dataset.f === "closed" ? '[data-f="openTender"]' : '[data-f="closed"]');
  if(other) other.checked = false;
});
/* ---------- Views, sidebar and the header card ---------- */
let hdView = "list";
function hdUpdatePg(){
  const live = items.filter(it=>isLive(it)), fin = live.filter(it=>stageIndex(it) === STAGES.length).length, active = live.length - fin;
  $("#pgTitle").textContent = {dash:"Papan Pemuka", list:"Pembelian", bud:"Anggaran"}[hdView];
  $("#pgSub").textContent = {dash:`${active} aktif daripada ${items.length} pembelian.`, list:`${items.length} pembelian dalam sistem. Carian mencari tajuk, pembekal, no. PO, no. Delivery Order dan sebutharga.`, bud:"Penggunaan anggaran mengikut Tajuk Perbelanjaan"}[hdView];
}
function hdSetView(v){
  hdView = v; document.body.dataset.view = v; try{ sessionStorage.setItem("apt-view", v); }catch(e){}
  const ids = {dash:"navDash", list:"navList", bud:"navBud"};
  Object.entries(ids).forEach(([k, id])=>$("#" + id).classList.toggle("active", k === v));
  document.querySelectorAll("#bnav [data-v]").forEach(b=>b.classList.toggle("on", b.dataset.v === v));
  hdUpdatePg(); scrollTo(0, 0);
}
(function(){
  const body = document.body, mq = matchMedia("(max-width:900px)");
  const setOpen = o=>{ body.classList.toggle("nav-open", o); $("#navToggle").setAttribute("aria-expanded", String(o)); };
  $("#navToggle").onclick = ()=>setOpen(!body.classList.contains("nav-open"));
  $("#navBackdrop").onclick = ()=>setOpen(false);
  document.addEventListener("keydown", e=>{ if(e.key === "Escape") setOpen(false); });
  mq.addEventListener("change", ()=>setOpen(false));
  $("#heroCrest").src = IMG_CREST2;
  document.querySelector(".hero .actions").addEventListener("click", e=>{ if(e.target.closest("button") && mq.matches) setOpen(false); });
  $("#navDash").onclick = ()=>hdSetView("dash"); $("#navList").onclick = ()=>hdSetView("list"); $("#navBud").onclick = ()=>hdSetView("bud");
  $("#btnGuide2").onclick = ()=>$("#btnManual").click();
  // pressing a number card, a step or a budget card shows the matching purchases
  document.addEventListener("click", e=>{ if(e.target.closest("#stats button.stat, #overview [data-f], #budgets .bcard")) setTimeout(()=>{ if(hdView !== "list") hdSetView("list"); }, 0); }, true);
  const q = $("#q"); if(q) q.addEventListener("input", ()=>{ if(hdView !== "list") hdSetView("list"); });
  // the search box sits at the top of the home page; "/" jumps to it
  $("#topSearch").insertBefore($("#q"), $("#topSearch").querySelector("kbd"));
  document.addEventListener("keydown", e=>{ if(e.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) && !document.querySelector("dialog[open]")){ e.preventDefault(); hdSetView("list"); $("#q").focus(); } });
  // menu order, like the Documents Storage app
  { const act = document.querySelector(".hero .actions"), foot = $("#navFoot");
    ["navList","btnNew","navDash","navBud","navRep","navMn","navSup","navMg","navAc","navBk","navTr","navXI","btnAudit","btnUsers","btnSettings","btnManual","btnInstall"].forEach(id=>{ const el = document.getElementById(id); if(el) act.insertBefore(el, foot); }); }
  // Eksport / Import
  $("#navXI").onclick = ()=>$("#xiDlg").showModal();
  $("#xiClose").onclick = ()=>$("#xiDlg").close();
  $("#xiExport").onclick = ()=>{ $("#xiDlg").close(); $("#btnCsv").click(); };
  $("#xiImport").onclick = ()=>{ $("#xiDlg").close(); $("#btnImport").click(); };
  $("#xiDlg").addEventListener("click", e=>{ if(e.target === $("#xiDlg")) $("#xiDlg").close(); });
  new MutationObserver(()=>{ $("#xiImport").hidden = $("#btnImport").hidden; }).observe($("#btnImport"), {attributes:true, attributeFilter:["hidden"]}); $("#xiImport").hidden = $("#btnImport").hidden;
  // Settings (owner only): the Hijri date can be moved by a few days and everyone sees the change
  { const KEY = "apt-hijri-off", META = "apt-hijri-meta", TZ2 = "Asia/Brunei", NAMES = ["Muharram","Safar","Rabiulawal","Rabiulakhir","Jamadilawal","Jamadilakhir","Rejab","Syaaban","Ramadan","Syawal","Zulkaedah","Zulhijjah"];
    let draft = 0;
    const clamp = n=>Math.max(-5, Math.min(5, parseInt(n, 10) || 0));
    const saved = ()=>{ try{ return clamp(localStorage.getItem(KEY)); }catch(e){ return 0; } };
    const parts = off=>{ const f = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", {day:"numeric", month:"numeric", year:"numeric", timeZone:TZ2}).formatToParts(new Date(Date.now() + off * 864e5)), g = k=>+f.find(x=>x.type === k).value; return {d:g("day"), m:g("month"), y:g("year")}; };
    const text = off=>{ const p = parts(off); return p.d + " " + NAMES[p.m - 1] + " " + p.y + "H"; };
    const owner = ()=>!!((typeof isAdmin !== "undefined" && isAdmin) || (typeof me !== "undefined" && me && me.isOwner));
    function fillPick(){ const dsel = $("#hjDay"), msel = $("#hjMonth"); if(!dsel.options.length){ for(let i = 1; i <= 30; i++) dsel.add(new Option(String(i), String(i))); NAMES.forEach((n, i)=>msel.add(new Option(n, String(i + 1)))); } }
    function render(){
      fillPick(); const p = parts(draft);
      $("#hjBase").textContent = text(0); $("#hjNew").textContent = text(draft);
      $("#hjOut").textContent = (draft > 0 ? "+" : "") + draft;
      $("#hjDay").value = String(p.d); $("#hjMonth").value = String(p.m);
      $("#hjMinus").disabled = draft <= -5; $("#hjPlus").disabled = draft >= 5;
      let meta = null; try{ meta = JSON.parse(localStorage.getItem(META) || "null"); }catch(e){}
      $("#hjMeta").textContent = meta && meta.at ? "Dikemas kini oleh " + (meta.by || "pemilik sistem") + " pada " + dmy(new Date(meta.at).toLocaleDateString("en-CA", {timeZone:TZ2})) : "Belum pernah diubah.";
    }
    window.applyHijriOffset = (n, meta)=>{ n = clamp(n); try{ localStorage.setItem(KEY, String(n)); if(meta) localStorage.setItem(META, JSON.stringify(meta)); }catch(e){} if($("#setDlg").open){ draft = n; render(); } };
    function open(){ if(!owner()){ toast("Hanya pentadbir boleh menukar tetapan."); return; } draft = saved(); render(); $("#setDlg").showModal(); }
    $("#btnSettings").onclick = open;
    $("#hcHijriSet").onclick = e=>{ e.stopPropagation(); open(); };
    const pillTap = ()=>{ if(owner()) open(); else toast("Hanya pentadbir boleh menukar tarikh Hijrah."); };
    $("#hcHijriPill").onclick = pillTap;
    $("#hcHijriPill").onkeydown = e=>{ if(e.key === "Enter" || e.key === " "){ e.preventDefault(); pillTap(); } };
    $("#setClose").onclick = ()=>$("#setDlg").close();
    $("#hjMinus").onclick = ()=>{ draft = clamp(draft - 1); render(); };
    $("#hjPlus").onclick = ()=>{ draft = clamp(draft + 1); render(); };
    $("#hjReset").onclick = ()=>{ draft = 0; render(); };
    const pick = ()=>{ const d = +$("#hjDay").value, m = +$("#hjMonth").value; for(let off = -5; off <= 5; off++){ const p = parts(off); if(p.d === d && p.m === m){ draft = off; render(); return; } } toast("Tarikh itu terlalu jauh daripada tarikh sistem (maksimum 5 hari)."); render(); };
    $("#hjDay").onchange = pick; $("#hjMonth").onchange = pick;
    $("#hjSave").onclick = async ()=>{
      if(!owner()){ toast("Hanya pentadbir boleh menukar tetapan."); return; }
      const meta = {by: me.name || me.id || "", at: Date.now()};
      try{ localStorage.setItem(KEY, String(draft)); localStorage.setItem(META, JSON.stringify(meta)); }catch(e){}
      if(typeof db !== "undefined" && db && typeof col !== "undefined" && col){ try{ await db.collection("settings").doc("hijri").set({offset: draft, by: meta.by, updated: meta.at}); }catch(e){ toast("Tidak dapat menyimpan ke storan kongsi. Cuba lagi."); return; } }
      try{ audit("Hijri date adjusted", "", (draft > 0 ? "+" : "") + draft + " hari (" + text(draft) + ")"); }catch(e){}
      render(); toast("Tetapan disimpan. Tarikh Hijrah dikemas kini untuk semua pengguna.");
    };
  }
  // bottom navigation on phones
  $("#bnav").addEventListener("click", e=>{ const b = e.target.closest("[data-v]"); if(!b) return; if(b.dataset.v === "more") setOpen(!body.classList.contains("nav-open")); else { setOpen(false); hdSetView(b.dataset.v); } });
  $("#dashQ").onclick = ()=>{ hdSetView("list"); setTimeout(()=>{ const q = $("#q"); if(q) q.focus(); }, 60); };
  // round "new purchase" button on phones
  const fab = $("#fabNew"), nb = $("#btnNew"), sync = ()=>{ fab.hidden = nb.hidden; };
  fab.onclick = ()=>nb.click(); new MutationObserver(sync).observe(nb, {attributes:true, attributeFilter:["hidden"]}); sync();
  // date, Hijri date and live clock (Brunei time)
  const HIJRI = ["Muharram","Safar","Rabiulawal","Rabiulakhir","Jamadilawal","Jamadilakhir","Rejab","Syaaban","Ramadan","Syawal","Zulkaedah","Zulhijjah"], HIJRI_EN = ["Muharram","Safar","Rabi\u2019 I","Rabi\u2019 II","Jumada I","Jumada II","Rajab","Sha\u2019ban","Ramadan","Shawwal","Dhu al-Qi\u2019dah","Dhu al-Hijjah"], TZ = "Asia/Brunei";
  function hijri(d, en){ try{ const f = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", {day:"numeric", month:"numeric", year:"numeric", timeZone:TZ}).formatToParts(new Date(d.getTime() + (parseInt(localStorage.getItem("apt-hijri-off"), 10) || 0) * 864e5)), g = k=>+f.find(x=>x.type === k).value; return g("day") + " " + HIJRI[g("month") - 1] + " " + g("year") + "H"; }catch(e){ return ""; } }
  function tick(){
    const d = new Date(), en = typeof LANG !== "undefined" && LANG === "en", loc = en ? "en-GB" : "ms-MY";
    const wd = new Intl.DateTimeFormat(loc, {weekday:"short", timeZone:TZ}).format(d), ds = new Intl.DateTimeFormat(loc, {day:"numeric", month:"short", year:"numeric", timeZone:TZ}).format(d), hj = hijri(d, en);
    $("#hcGregL").textContent = (en ? "Gregorian" : "Masihi") + " \u00B7 " + wd; $("#hcGregV").textContent = ds;
    $("#hcHijriL").textContent = en ? "Hijri" : "Hijrah"; $("#hcHijriV").textContent = hj;
    $("#pgDate").textContent = ds; $("#pgHijri").textContent = hj;
    const t = new Intl.DateTimeFormat("en-GB", {hour:"2-digit", minute:"2-digit", second:"2-digit", hour12:false, timeZone:TZ}).format(d);
    $("#hcTime").innerHTML = t.slice(0, 5) + "<i>" + t.slice(5) + "</i>";
  }
  tick(); setInterval(tick, 1000);
  try{ sessionStorage.removeItem("apt-view"); }catch(e){} hdSetView("list"); /* refresh always opens the Utama (home) page */
})();

$("#btnNew").onclick = ()=>openDlg(null);
$("#btnSave").onclick = save;
$("#btnDel").onclick = del;
$("#btnCsv").onclick = exportCsv;
$("#btnManual").onclick = ()=>openGuide();
$("#manClose").onclick = ()=>$("#manualDlg").close();
$("#manPrint").onclick = ()=>openManualPrint("print");
$("#manPdf").onclick = ()=>openManualPrint("pdf");
$("#btnAddItem").onclick = ()=>{ $("#itemRows").insertAdjacentHTML("beforeend", itemRowHTML({})); wireItems(); };
$("#q").oninput = render;
$("#fCat").onchange = render;
$("#btnClearF").onclick = ()=>{ filter = "all"; $("#q").value = ""; $("#fCat").value = ""; $("#fMethod").value = ""; $("#fBy").value = ""; render(); };
document.querySelectorAll("#catTabs [data-cat]").forEach(b=>b.onclick=()=>{ $("#fCat").value = b.dataset.cat; render(); });
$("#fMethod").onchange = render; $("#fBy").onchange = render;
document.querySelectorAll("#frm .seg[data-pick]").forEach(g=>g.querySelectorAll("button").forEach(b=>b.onclick=()=>{
  const inp = $("#frm")[g.dataset.pick]; if(!inp) return;
  inp.value = inp.value===b.dataset.v ? "" : b.dataset.v;
  if(g.dataset.pick==="category"){ buildBudgetSelect($("#budgetHead").value); headSync(); } if(g.dataset.pick==="method" && inp.value === RENTAL_METHOD) rentalAuto(); if(g.dataset.pick==="method" && inp.value === TONER_METHOD) tonerAuto();
  if(g.dataset.pick==="method"){ const keep = readItems(); $("#itemRows").innerHTML = (keep.length?keep:[{}]).map(itemRowHTML).join(""); wireItems(); updTotal(); }
  if(g.dataset.pick==="method" && needsMinit({method:inp.value})) minitTab = "minitP";
  refreshSteps();
}));
document.querySelectorAll("#notePanel [data-nt]").forEach(t=>t.onclick=()=>{ noteTab = t.dataset.nt; renderNotes(); });
$("#btnTheme").onclick = ()=>{ const t = isDark() ? "light" : "dark"; document.documentElement.dataset.theme = t; try{ localStorage.setItem("apt-theme", t); }catch(e){} applyTheme(); };
applyTheme();
document.querySelectorAll("[data-doc]").forEach(b=>b.onclick=()=>openDoc(b.dataset.doc));
$("#dvClose").onclick = ()=>$("#docView").close();
$("#dvDownload").onclick = downloadDoc;
$("#dvPrint").onclick = printDoc;
$("#btnLang").querySelectorAll("button").forEach(b=>b.onclick = ()=>{ if(LANG===b.dataset.lang) return; LANG = b.dataset.lang; try{ localStorage.setItem("apt-lang", LANG); }catch(e){} applyLang(); });
$("#budgetHead").onchange = e=>{ const f = $("#frm"); const b = headsFor(f.budgetYear.value, f.category.value || "Sekolah").find(x=>x.t===e.target.value); if(b) f.approvedBudget.value = (Number(b.amt)||0).toFixed(2); };
$("#budgetYear").onchange = ()=>buildBudgetSelect($("#budgetHead").value);
$("#btnUsers").onclick = openUsers;
$("#btnAudit").onclick = openAudit;
$("#auditClose").onclick = ()=>$("#auditDlg").close();
$("#auditCsv").onclick = exportAudit;
$("#aQ").oninput = renderAudit;
$("#aType").onchange = renderAudit;
$("#usersClose").onclick = ()=>$("#usersDlg").close();
$("#usersDone").onclick = ()=>$("#usersDlg").close();
$("#uAdd").onclick = addChosen;
$("#uSearch").oninput = e=>searchUsers(e.target.value);
$("#uSearch").onblur = ()=>setTimeout(()=>{ $("#uResults").hidden = true; }, 150);
$("#gateCrest").src = IMG_CREST2;
$("#sort").onchange = render;
$("#heroCrest").src = IMG_CREST2;
$("#btnBell").onclick = e=>{ e.stopPropagation(); const p = $("#notePanel"); p.hidden = !p.hidden; $("#btnBell").setAttribute("aria-expanded", String(!p.hidden));
  document.body.classList.remove("nav-open");
  if(!p.hidden){ const r = $("#btnBell").getBoundingClientRect(); p.style.top = (r.bottom + 10) + "px"; if(innerWidth <= 900){ p.style.left = "12px"; p.style.right = "12px"; } else { p.style.left = "auto"; p.style.right = Math.max(12, innerWidth - r.right) + "px"; } } };
$("#notePanel").onclick = e=>e.stopPropagation();
document.addEventListener("click", closePanel);
document.addEventListener("keydown", e=>{ if(e.key==="Escape") closePanel(); });
$("#btnReadAll").onclick = ()=>{ buildNotes().forEach(n=>seen.add(n.id)); saveSeen(seen); renderNotes(); };
document.querySelectorAll("[data-print]").forEach(b=>b.onclick=()=>openPrint(b.dataset.print));
$("#pvPrint").onclick = doPrint;
$("#pvPdf").onclick = pdf601;
$("#pvWord").onclick = word601;
/* Officer dropdown in the form preview: changes the name/post on the form at once and is kept in the purchase with the other preview edits */
function pvOfficerSync(){
  const wrap = $("#pvOfWrap"), sel = $("#pvOfficer"); if(!wrap || !sel) return;
  const k = OFFICER_STAGE[pvForm], show = !!k && !pvVO && !!pvDraft;
  wrap.hidden = !show; if(!show) return;
  $("#pvOfLbl").textContent = lt("Pegawai pada borang", "Officer on form");
  sel.innerHTML = officerOptions((pvDraft.stages || {})[k] || {}); sel.disabled = !pvEdit;
}
$("#pvOfficer").onchange = ()=>{
  const k = OFFICER_STAGE[pvForm]; if(!k || !pvDraft || !pvEdit) return;
  pvDraft.stages = pvDraft.stages || {}; pvDraft.stages[k] = {...(pvDraft.stages[k] || {}), officer: $("#pvOfficer").value};
  const dlg = $("#printView"), top = dlg.scrollTop; renderPv(); dlg.scrollTop = top; pvChanged = true;
};
$("#printView").addEventListener("close", ()=>{ const w = $("#pvOfWrap"); if(w) w.hidden = true; });
$("#pvClose").onclick = ()=>{ applyPv(); $("#printView").close(); };
$("#btnReport").onclick = openReport;
$("#printView").addEventListener("cancel", ()=>applyPv());
$("#pvSave").onclick = ()=>{ applyPv(); $("#printView").close(); save(); };
$("#celClose").onclick = ()=>{ $("#celebrate").hidden = true; };
$("#autoFile").onchange = e=>{ const fs=[...e.target.files]; e.target.value=""; autoFill(fs); };
const drop = $("#drop");
["dragenter","dragover"].forEach(ev=>drop.addEventListener(ev,e=>{ e.preventDefault(); drop.classList.add("over"); }));
["dragleave","drop"].forEach(ev=>drop.addEventListener(ev,e=>{ e.preventDefault(); drop.classList.remove("over"); }));
drop.addEventListener("drop", e=>autoFill([...e.dataTransfer.files]));
featWire();
init().finally(()=>{ try{ setTimeout(()=>window.__splash.hide(), col ? 3500 : 0); }catch(e){} });
applyLang();
