/* ---------- Language (Bahasa Melayu / English) ---------- */
let LANG = (()=>{ try{ return localStorage.getItem("apt-lang")==="en" ? "en" : "ms"; }catch(e){ return "ms"; } })();
const EN = {"Penggunaan anggaran mengikut Tajuk Perbelanjaan":"Budget use by expenditure head","Penggunaan anggaran":"Budget use","Pembelian dibatalkan":"Purchase cancelled","Batal":"Cancel","Dibatalkan":"Cancelled","Muat turun Word":"Download Word","Menyediakan Word…":"Preparing Word…","Fail Word tidak disimpan.":"Word file not saved.","Tidak dapat menyediakan fail Word. Cuba lagi.":"Couldn’t make the Word file. Try again.","Dokumen tidak dapat dimuatkan. Gunakan Buka di OneDrive untuk melihatnya.":"The document couldn’t be loaded. Use Open in OneDrive to view it.","Dokumen tidak dapat dimuatkan. Cuba lagi sebentar lagi.":"The document couldn’t be loaded. Try again in a moment.","Membuka halaman Microsoft…":"Opening the Microsoft page…","Belum ada akses":"No access yet","Tidak dapat menyambung":"Can’t connect","OneDrive tidak dapat dibuka sekarang. Semak sambungan internet anda dan cuba lagi.":"OneDrive can’t be opened right now. Check your internet connection and try again.","Cuba lagi":"Try again","Memuatkan…":"Loading…","Terima kasih kerana bersabar.":"Thank you for your patience.","Log masuk dengan Microsoft":"Sign in with Microsoft","Log keluar":"Sign out","Sambung semula OneDrive":"Reconnect OneDrive","OneDrive disambung semula.":"OneDrive reconnected.","Membuka tetingkap Microsoft…":"Opening Microsoft window…","Log masuk tidak berjaya. Cuba lagi.":"Sign-in didn’t work. Try again.","Tetingkap log masuk disekat. Benarkan pop-up untuk laman ini dan cuba lagi.":"The sign-in window was blocked. Allow pop-ups for this site and try again.","Belum ada pengguna ditambah. Hanya orang dalam senarai ini (dan pemilik sistem) boleh log masuk.":"No users added yet. Only people in this list (and the system owner) can sign in.","Pemilik sistem":"System owner","Buka di OneDrive":"Open in OneDrive","Sambungkan Microsoft 365 dalam tetapan Claude untuk menyalin fail ke OneDrive.":"Connect Microsoft 365 in Claude settings to copy files to OneDrive.","Log masuk semula ke Microsoft 365 dalam tetapan Claude untuk menyalin fail ke OneDrive.":"Sign in to Microsoft 365 again in Claude settings to copy files to OneDrive.","Kebenaran OneDrive tidak diberikan, jadi fail tidak disalin ke OneDrive.":"OneDrive permission wasn’t given, so the file wasn’t copied to OneDrive.","Organisasi anda tidak membenarkan penyalinan ke OneDrive dari sini.":"Your organisation doesn’t allow copying to OneDrive from here.","Tukar ke mod gelap":"Switch to dark mode","Tukar ke mod cerah":"Switch to light mode","Indent (Borang Pesanan)":"Indent (Purchase order)","Dokumen":"Document","Muat turun":"Download","Memuatkan dokumen…":"Loading document…","Belum ada fail dimuat naik":"No file uploaded yet","Dokumen tidak dapat dibuka di sini. Gunakan Muat turun untuk membukanya.":"The document can’t be opened here. Use Download to open it.","Fail tidak disimpan.":"File not saved.","Tidak dapat memuat turun fail. Cuba lagi.":"Couldn’t download the file. Try again.","Cetakan disekat dalam tetingkap ini, jadi fail asal sedang dimuat turun. Buka fail itu dan cetak dari situ.":"Printing is blocked in this window, so the original file is being downloaded. Open it and print from there.","Borang 601 → 602 → T-607 → Indent → DO → Invois":"Borang 601 → 602 → T-607 → Indent → DO → Invoice","Sistem Pemantauan Pembelian":"Purchase Tracker","Sistem Pemantauan Pembelian": "Purchase Tracker", "Lambang Yayasan Sultan Haji Hassanal Bolkiah": "Yayasan Sultan Haji Hassanal Bolkiah crest", "Memuatkan…": "Loading…", "Pengguna": "Users", "Log Audit": "Audit log", "Eksport ke Excel (CSV)": "Export to Excel (CSV)", "Pemberitahuan": "Notifications", "Tanda semua dibaca": "Mark all as read", "Pembelian baharu": "New purchase", "Ringkasan": "Summary", "Pembelian di setiap langkah": "Purchases at each step", "Status semasa setiap pembelian (tekan langkah untuk menapis)": "Where every purchase is now (tap a step to filter)", "Cari tajuk, pembekal, no. PO, no. Delivery Order, sebutharga, no. siri…": "Search title, supplier, PO no., Delivery Order no., quotation, serial no.…", "Cari pembelian": "Search purchases", "Susun pembelian": "Sort purchases", "Susun: ID terbaru": "Sort: newest ID", "Susun: ID terawal": "Sort: oldest ID", "Susun: no. fail": "Sort: file no.", "Susun: kemas kini terkini": "Sort: last updated", "Susun: menunggu paling lama": "Sort: waiting longest", "Susun: nilai tertinggi": "Sort: highest value", "Tutup": "Close", "Muat naik dokumen untuk mengisi secara automatik": "Upload documents to fill in automatically", "601, 602, sebutharga, T-607, Borang Pesanan, Delivery Order atau invois. PDF, Word, JPG atau PNG. Pilih beberapa fail sekali gus, atau seret ke sini.": "601, 602, quotation, T-607, Borang Pesanan, DO or invoice. PDF, Word, JPG or PNG. Pick several at once, or drop them here.", "Langkah proses": "Process steps", "Padam pembelian": "Delete purchase", "Simpan pembelian": "Save purchase", "Pratonton borang": "Form print preview", "Muat turun PDF": "Download PDF", "Menyediakan PDF…": "Making PDF…", "Cetak": "Print", "Simpan": "Save", "Eksport CSV": "Export CSV", "Cari pengguna, pembelian, nama fail…": "Search user, purchase, file name…", "Cari log audit": "Search audit log", "Tapis mengikut tindakan": "Filter by action", "Semua tindakan": "All actions", "Tarikh dan masa": "Date and time", "Tindakan": "Action", "Butiran": "Details", "Pengguna dan akses": "Users and access", "Tambah pengguna": "Add user", "Taip nama atau e-mel": "Type a name or email", "Cari rakan sekerja": "Search for a colleague", "Peranan": "Role", "Pemerhati (lihat sahaja)": "Viewer (view only)", "Penyunting (boleh tambah dan sunting pembelian)": "Editor (can add and edit purchases)", "Pentadbir (boleh sunting dan urus pengguna)": "Admin (can edit and manage users)", "Menambah…": "Adding…", "Pentadbir dan perkongsian": "Admins and sharing", "Selesai": "Completed", "Pembelian selesai": "Purchase complete", "Nota penghantaran": "Delivery order", "Invois": "Invoice", "Invois dan bayaran": "Invoice and payment", "Tarikh PO": "PO date", "Ditandatangani Ketua Bahagian": "Signed by Head of Division", "Ditandatangani Penolong Pengarah Urusan": "Signed by Assistant Managing Director", "Catatan PO": "PO remarks", "Nama Syarikat": "Company name", "Tarikh DO": "DO date", "Diterima oleh": "Received by", "Jaminan": "Warranty", "No. Invois": "Invoice no.", "Tarikh Invois": "Invoice date", "Lampirkan fail": "Attach file", "Buang barang": "Remove item", "Pilih tempoh sah laku": "Choose a validity period", "Menunggu": "Pending", "Invois selesai": "Invoice done", "Pembelian": "Purchases", "Dalam proses": "In progress", "Jumlah nilai": "Total value", "Papar semua": "Show all", "Belum ada pembelian": "No purchases yet", "Tambah pembelian pertama anda untuk memantaunya dari 601 hingga invois.": "Add your first purchase to track it from 601 to invoice.", "Pembelian yang ditambah oleh pentadbir akan dipaparkan di sini.": "Purchases added by the admin will appear here.", "Tiada padanan": "No match", "Cuba perkataan carian lain atau papar semua langkah.": "Try another search word or show all steps.", "Selesai, semua dokumen dimuat naik": "Complete, all documents uploaded", "Langkah selesai, dokumen belum lengkap": "Steps done, documents missing", "Fail dilampirkan. Simpan pembelian untuk menyimpannya.": "File attached. Save the purchase to keep it.", "Sunting pembelian": "Edit purchase", "Butiran pembelian": "Purchase details", ", tetapi fail tidak dapat dilampirkan": ", but the file couldn’t be attached", "Semua dokumen dimuat naik dan setiap langkah selesai. Simpan untuk menandakan pembelian ini selesai.": "All documents uploaded and every step is done. Save to mark this purchase complete.", "Semak maklumat yang diisi, kemudian simpan pembelian.": "Check the filled details, then save the purchase.", "Masukkan tajuk pembelian dahulu.": "Enter the purchase title first.", "Lengkapkan langkah mengikut urutan: 601, 602, T-607, Indent, Delivery Order, Invois.": "Complete the steps in order: 601, 602, T-607, Indent, Delivery Order, Invoice.", "Pembelian disimpan.": "Purchase saved.", "Pembelian ditambah.": "Purchase added.", "Anda hanya mempunyai akses lihat. Perubahan tidak disimpan.": "You have view-only access. Changes were not saved.", "Tidak dapat menyimpan. Semak sambungan anda dan cuba lagi.": "Couldn’t save. Check your connection and try again.", "Klik sekali lagi untuk padam": "Click again to delete", "Klik “Klik sekali lagi untuk padam” untuk mengesahkan. Tindakan ini tidak boleh dibatalkan.": "Click “Click again to delete” to confirm. This can’t be undone.", "Pembelian dipadam.": "Purchase deleted.", "Tidak dapat memadam. Cuba lagi.": "Couldn’t delete. Try again.", "Dokumen Indent, Delivery Order dan Invois telah dimuat naik dan setiap langkah selesai. Pembelian ini selesai.": "Indent, Delivery Order and Invoice documents uploaded and every step is done. This purchase is complete.", "Dokumen Indent, Delivery Order dan Invois telah dimuat naik. Tandakan langkah yang tinggal sebagai selesai.": "Indent, Delivery Order and Invoice documents uploaded. Tick the remaining steps as completed.", "Tambah barang": "Add item", "Barang": "Item", "Kuantiti": "Qty", "Harga": "Price", "Jumlah": "Total", "Syarikat": "Company", "No. sijil": "Cert no.", "Tajuk perbelanjaan": "Expenditure head", "Mengapa pembelian ini diperlukan?": "Why is this purchase needed?", "Terangkan pembelian": "Describe the purchase", "Tambah baris": "Add a line", "Taip di sini": "Type here", "Cetakan disekat dalam tetingkap ini, jadi PDF sedang disediakan. Buka PDF dan cetak dari situ.": "Printing is blocked in this window, so a PDF is being made instead. Open the PDF and print it from there.", "PDF tidak disimpan.": "PDF not saved.", "Penyedia PDF tidak dapat dimuatkan. Semak sambungan internet anda dan cuba lagi.": "The PDF maker couldn’t load. Check your internet connection and try again.", "Tidak dapat menyediakan PDF. Cuba lagi.": "Couldn’t make the PDF. Try again.", "Pratonton borang dengan butiran pembelian ini.": "Preview of the form with this purchase’s details.", "Eksport dibatalkan.": "Export cancelled.", "tiada teks yang boleh dibaca. Cuba imbasan yang lebih jelas, atau gambar dalam JPG atau PNG.": "no readable text was found. Try a clearer scan, or a photo as JPG or PNG.", "pembaca PDF atau Word tidak dapat dimuatkan. Semak sambungan internet anda dan cuba lagi.": "the PDF or Word reader couldn’t load. Check your internet connection and try again.", "kebenaran untuk Claude membaca fail telah ditolak. Muat semula halaman dan benarkan.": "permission for Claude to read files was declined. Reload the page and allow it to use this.", "terlalu banyak fail sekali gus. Tunggu seminit, kemudian muat naik fail ini semula.": "too many files at once. Wait a minute, then upload this file again.", "butiran tidak dapat dibaca. Muat naik semula, atau isi langkah ini secara manual.": "the details couldn’t be read. Upload it again, or fill this step by hand.", "imej halaman tidak dapat dihantar. Cuba PDF atau imej yang lebih kecil.": "the page image couldn’t be sent. Try a PDF or a smaller image.", "fail ini tidak dapat dibaca. Muat naik semula, atau isi langkah ini secara manual.": "this file couldn’t be read. Upload it again, or fill this step by hand.", "No. Fail": "File no.", "Tajuk": "Title", "Pemohon": "Requested by", "Bahagian": "Division", "Untuk": "For", "Tajuk Perbelanjaan": "Expenditure head", "Kaedah": "Method", "Pembekal": "Supplier", "No. Sijil Pembekal": "Supplier cert. no.", "No. Siri": "Serial numbers", "Langkah Semasa": "Current step", "Tidak": "No", "Pemerhati": "Viewer", "Penyunting": "Editor", "Pentadbir": "Admin", "Anda": "You", "Buang": "Remove", "Sahkan buang": "Confirm remove", "Peranan dikemas kini.": "Role updated.", "Tidak dapat menukar peranan. Cuba lagi.": "Couldn’t change the role. Try again.", "Rakan sekerja": "Colleague", "Pengguna dibuang.": "User removed.", "Tidak dapat membuang pengguna. Cuba lagi.": "Couldn’t remove the user. Try again.", "Kosongkan": "Clear", "Sudah ditambah": "Already added", "Tetamu": "Guest", "Tidak dapat menambah pengguna. Cuba lagi.": "Couldn’t add the user. Try again.", "Log masuk": "Log in", "Selamat datang": "Welcome", "Telah log masuk": "Signed in", "Sila log masuk": "Please sign in", "Buka halaman ini semasa log masuk ke akaun Claude dalam organisasi anda, kemudian muat semula.": "Open this page while signed in to your Claude account in your organisation, then reload.", "Sambungan ke data terputus. Muat semula untuk cuba lagi.": "Lost connection to shared data. Reload to try again.", "Pemerhati, lihat sahaja": "Viewer, view only", "Disimpan pada peranti ini": "Saved on this device", "Belum ada aktiviti direkodkan.": "No activity recorded yet.", "Seseorang": "Someone", "rakan sekerja": "a colleague", "Permohonan pembelian": "Purchase request", "Pembelian secara terus (≤ B$5,000)": "Direct purchase (≤ B$5,000)", "Memohon penyediaan Borang Pesanan": "Request for purchase order", "Borang Pesanan (PO)": "Purchase order (PO)", "Tarikh 601": "Date of 601", "Tarikh 602": "Date of 602", "No. Sebutharga": "Quotation no.", "Tarikh Sebutharga": "Quotation date", "Tempoh Sah Laku Sebutharga": "Quotation validity", "Harga sebutharga yang disokong (B$)": "Supported price (B$)", "Tempoh Siap / Pembekalan": "Delivery term", "Rujukan": "Reference", "Tarikh": "Date", "Dokumen yang disertakan": "Documents attached", "Salinan asal Borang 601": "Original Borang 601", "Salinan asal Borang 602": "Original Borang 602", "Salinan asal kebenaran bantuan / sumbangan": "Original aid / donation approval", "Salinan asal sebutharga / tawaran": "Original quotation / tender", "Surat kebenaran Penerimaan Tawaran": "Tender acceptance approval letter", "Salinan Award Letter": "Copy of award letter", "Salinan Kontrak": "Copy of contract", "Dokumen-dokumen sokongan": "Supporting documents", "Catatan": "Remarks", "Kaedah pembelian": "Purchase method", "Ulasan mengenai keperluan / penyediaan kerja": "Justification (why it is needed)", "Senarai Barang": "Items", "Keterangan Barang / Kerja": "Description", "Harga Seunit (B$)": "Unit price (B$)", "Jumlah Tuntutan (B$), ikut Harga sebutharga yang disokong": "Claim amount (B$), follows supported price", "Nama Syarikat, ikut 602": "Company name, follows 602", "Jumlah Invois (B$), ikut Jumlah Tuntutan Indent": "Invoice amount (B$), follows Indent claim amount", "No. PO": "PO no.", "No. DO": "Delivery Order no.", "Tajuk pembelian *": "Purchase title *", "Anggaran yang diluluskan (B$)": "Approved budget (B$)", "– Pilih tajuk perbelanjaan –": "– Choose expenditure head –", "Terus kepada Pembekal": "Direct from supplier", "Sebutharga": "Quotation", "Lain-lain": "Others", "Ya": "Yes", "Hanya orang dalam senarai ini (dan pentadbir) boleh log masuk. Peranan mereka menentukan apa yang boleh dilakukan.": "Only people in this list (and admins) can log in. Their role decides what they can do.", "Belum ada pengguna ditambah, jadi semua yang dikongsi sistem ini boleh melihatnya. Sebaik sahaja anda menambah pengguna pertama, hanya orang dalam senarai ini (dan pentadbir) boleh log masuk.": "No users added yet, so everyone the system is shared with can view it. As soon as you add the first user, only people in this list (and admins) can log in.", "Tiada rakan sekerja dengan nama itu.": "No colleague found with that name.", "Diisi secara automatik daripada langkah sebelumnya": "Filled in automatically from an earlier step", "Anda belum mempunyai akses ke sistem ini. Minta pentadbir menambah anda di bahagian": "You don’t have access to this system yet. Ask the admin to add you under", ", kemudian muat semula halaman ini.": ", then reload this page.", "Dokumen belum dimuat naik": "Document not uploaded", "Belum ada pemberitahuan. Pemberitahuan akan muncul apabila pembelian selesai atau memerlukan perhatian.": "No notifications yet. One appears here when a purchase is complete or needs attention.", "Cipta pembelian": "Created purchase", "Kemas kini pembelian": "Updated purchase", "Muat naik fail": "Uploaded file", "Buang fail": "Removed file", "Tambah pengguna ": "Added user", "Buang pengguna": "Removed user", "Tukar peranan": "Changed user role", "Eksport ke Excel": "Exported to Excel", "Eksport log audit": "Exported audit log", "Tandakan semua dibaca": "Mark all as read", "Klik untuk membuka langkah ini.": "Click to open this step.", "Taip dalam kotak kuning untuk mengisi borang. Tutup akan mengekalkan perubahan dalam pembelian; Simpan akan menyimpannya.": "Type in the yellow boxes to fill in the form. Close keeps your changes in the purchase; Save stores them."};
Object.assign(EN, {
  "Jenis pembelian":"Purchase type", "Pembuat":"Created by", "Tempoh 601 hingga Indent":"601 to Indent period", "belum ada Indent":"no Indent yet", "(sehingga hari ini)":"(up to today)", "ID":"ID", "Tiada pembuat":"No creator", "Tidak berkenaan (ditapis mengikut pembuat)":"Not applicable (filtered by creator)", "Kaedah pembelian":"Purchase method",
  "Pembelian Sekolah":"School purchase", "Pembelian Office":"Office purchase",
  "Pembelian Terus":"Direct purchase", "Sebutharga":"Quotation", "Tawaran":"Tender",
  "Semua jenis":"All types", "Semua kaedah":"All methods", "Semua":"All", "Minit":"Minutes",
  "Minit Permohonan kepada PPU":"Application minute to PPU", "Minit Sokongan":"Support minute",
  "Minit memohon kelulusan untuk membuat pembelian":"Minute requesting approval to purchase",
  "Minit sokongan / perakuan untuk meneruskan pembelian":"Minute supporting / recommending the purchase",
  "No. Rujukan Minit":"Minute ref. no.", "Tarikh Minit":"Minute date", "Dihantar kepada":"Sent to",
  "Disokong oleh":"Supported by", "Keputusan":"Decision", "Disokong":"Supported", "Tidak disokong":"Not supported", "Dalam pertimbangan":"Under consideration",
  "Minit Sebutharga":"Quotation minutes", "Minit Tawaran":"Tender minutes",
  "Tab Minit Permohonan kepada PPU dipaparkan di bawah.":"The Application minute to PPU tab is shown below.", "Selesai.":"Done.", "Import dari Excel (CSV)":"Import from Excel (CSV)", "Import":"Import", "Baharu":"New", "Kemas kini":"Update", "Fail tidak dapat dibaca. Gunakan fail CSV.":"The file couldn’t be read. Use a CSV file.", "Tiada pembelian dalam fail ini.":"No purchases in this file.", "Tiada pembelian dengan tajuk dalam fail ini.":"No purchases with a title in this file.", "Anda tidak mempunyai kebenaran untuk mengimport.":"You don’t have permission to import.", "Sekolah":"School", "Office":"Office", "Jumlah harga":"Total price", "Syarikat":"Company", "Invois":"Invoice", "🖨 Cetak":"🖨 Print", "⬇ Muat turun PDF":"⬇ Download PDF", "Saiz A4, margin biasa. Muat turun PDF atau cetak.":"A4 size, normal margins. Download a PDF or print it.", "📘 Panduan":"📘 User guide", "Panduan Pengguna":"User guide", "Urus bajet":"Manage budget", "Tahun bajet":"Budget year", "Tahun":"Year", "+ Tahun baharu":"+ New year", "+ Tambah tajuk":"+ Add head", "Simpan bajet":"Save budget", "Tajuk Perbelanjaan":"Expenditure head", "Anggaran (B$)":"Budget (B$)", "Bajet disimpan.":"Budget saved.", "Bajet tidak dapat disimpan. Cuba lagi.":"Budget couldn’t be saved. Try again.", "✕ Kosongkan tapisan":"✕ Clear filter", "Minit Sokongan belum selesai":"Support minute not done", "Minit sokongan keputusan penilaian sebelum surat award":"Minute supporting the evaluation result before the award letter", "Minit Sokongan Sebutharga":"Quotation support minute", "Minit Sokongan Tawaran":"Tender support minute", "Pembelian secara Sebutharga memerlukan Minit Sokongan. Selesai.":"Quotation purchases need a support minute. Done.", "Pembelian secara Sebutharga memerlukan Minit Sokongan. Belum selesai.":"Quotation purchases need a support minute. Not done yet.", "Pembelian secara Tawaran memerlukan Minit Sokongan. Selesai.":"Tender purchases need a support minute. Done.", "Pembelian secara Tawaran memerlukan Minit Sokongan. Belum selesai.":"Tender purchases need a support minute. Not done yet.", "Buat laporan":"Create report", "Laporan Pembelian":"Purchase report", "Laporan lengkap pembelian ini. Muat turun PDF atau cetak.":"Full report for this purchase. Download a PDF or print it.", "Baca surat":"Read letter", "Membaca…":"Reading…", "Fail ini tidak dapat dibaca. Cuba muat naik semula.":"This file can’t be read. Try uploading it again.", "Bulan / Tahun Surat Award":"Award letter month / year", "Bulan / Tahun Surat Penolakan":"Reject letter month / year", "Muat turun":"Download", "Sebutharga (SH)":"Quotation (SH)", "Tawaran (TN)":"Tender (TN)", "No. Rujukan Surat Penolakan":"Reject letter ref. no.", "+ Tambah syarikat":"+ Add company", "Nama syarikat":"Company name", "Evaluation Tender":"Tender evaluation", "Evaluation Tender belum selesai":"Tender evaluation not done", "Penilaian tawaran / sebutharga yang diterima":"Evaluation of the bids / quotations received", "Tarikh Penilaian":"Evaluation date", "Jawatankuasa Penilai":"Evaluation panel", "Syarikat Dicadangkan":"Recommended company", "Harga Dicadangkan (B$)":"Recommended price (B$)", "Evaluation Tender Sebutharga":"Quotation evaluation", "Evaluation Tender Tawaran":"Tender evaluation", "Pembelian secara Sebutharga memerlukan Evaluation Tender. Selesai.":"Quotation purchases need an evaluation. Done.", "Pembelian secara Sebutharga memerlukan Evaluation Tender. Belum selesai.":"Quotation purchases need an evaluation. Not done yet.", "Pembelian secara Tawaran memerlukan Evaluation Tender. Selesai.":"Tender purchases need an evaluation. Done.", "Pembelian secara Tawaran memerlukan Evaluation Tender. Belum selesai.":"Tender purchases need an evaluation. Not done yet.", "Tender Closing Date":"Tender closing date", "Peringatan tarikh tutup tawaran / sebutharga":"Reminder for the tender / quotation closing date", "Tarikh Tutup":"Closing date", "Masa Tutup":"Closing time", "Tarikh Buka Peti Tawaran":"Tender box opening date", "Bilangan Tawaran Diterima":"Number of bids received", "Masukkan tarikh tutup untuk mendapat peringatan.":"Enter the closing date to get reminders.", "Tarikh tutup tender belum dimasukkan":"Tender closing date not entered", "Tarikh tutup tender telah lepas":"Tender closing date has passed", "Tender ditutup hari ini":"Tender closes today", "Tender akan ditutup":"Tender closing soon", "Tender Closing Date Sebutharga":"Quotation closing date", "Tender Closing Date Tawaran":"Tender closing date", "Pembelian secara Sebutharga memerlukan Tender Closing Date. Selesai.":"Quotation purchases need a closing date. Done.", "Pembelian secara Sebutharga memerlukan Tender Closing Date. Belum selesai.":"Quotation purchases need a closing date. Not done yet.", "Pembelian secara Tawaran memerlukan Tender Closing Date. Selesai.":"Tender purchases need a closing date. Done.", "Pembelian secara Tawaran memerlukan Tender Closing Date. Belum selesai.":"Tender purchases need a closing date. Not done yet.", "Advert belum selesai":"Advert not done", "Iklan tawaran / sebutharga kepada syarikat":"Tender / quotation advert to companies", "No. Rujukan Iklan":"Advert ref. no.", "Diiklankan di":"Advertised in", "Tarikh Iklan":"Advert date", "Tarikh Tutup Iklan":"Advert closing date", "Advert Sebutharga":"Quotation advert", "Advert Tawaran":"Tender advert", "Pembelian secara Sebutharga memerlukan Advert. Selesai.":"Quotation purchases need an advert. Done.", "Pembelian secara Sebutharga memerlukan Advert. Belum selesai.":"Quotation purchases need an advert. Not done yet.", "Pembelian secara Tawaran memerlukan Advert. Selesai.":"Tender purchases need an advert. Done.", "Pembelian secara Tawaran memerlukan Advert. Belum selesai.":"Tender purchases need an advert. Not done yet.", "Acceptance Letter From Vendor":"Acceptance letter from vendor", "Acceptance Letter From Vendor belum diterima":"Acceptance letter from vendor not received", "Surat penerimaan award daripada syarikat berjaya":"The winning company's letter accepting the award", "No. Rujukan Surat Penerimaan":"Acceptance letter ref. no.", "Tarikh Surat Penerimaan":"Acceptance letter date", "Nama Syarikat (Vendor)":"Company name (vendor)", "Tarikh Diterima":"Date received", "Acceptance Letter From Vendor Sebutharga":"Quotation acceptance letter from vendor", "Acceptance Letter From Vendor Tawaran":"Tender acceptance letter from vendor", "Pembelian secara Sebutharga memerlukan Acceptance Letter From Vendor. Selesai.":"Quotation purchases need an acceptance letter from the vendor. Done.", "Pembelian secara Sebutharga memerlukan Acceptance Letter From Vendor. Belum selesai.":"Quotation purchases need an acceptance letter from the vendor. Not done yet.", "Pembelian secara Tawaran memerlukan Acceptance Letter From Vendor. Selesai.":"Tender purchases need an acceptance letter from the vendor. Done.", "Pembelian secara Tawaran memerlukan Acceptance Letter From Vendor. Belum selesai.":"Tender purchases need an acceptance letter from the vendor. Not done yet.", "Award and Reject Letter":"Award and reject letter", "Award and Reject Letter belum selesai":"Award and reject letter not done", "Surat award kepada syarikat berjaya dan surat penolakan kepada syarikat lain":"Award letter to the winning company and reject letters to the others", "No. Rujukan Surat Award":"Award letter ref. no.", "Tarikh Surat Award":"Award letter date", "Syarikat Berjaya (Award)":"Winning company (award)", "Syarikat Ditolak (Reject)":"Rejected companies", "Tarikh Surat Penolakan":"Reject letter date", "Award and Reject Letter Sebutharga":"Quotation award and reject letter", "Award and Reject Letter Tawaran":"Tender award and reject letter", "Pembelian secara Sebutharga memerlukan Award and Reject Letter. Selesai.":"Quotation purchases need an award and reject letter. Done.", "Pembelian secara Sebutharga memerlukan Award and Reject Letter. Belum selesai.":"Quotation purchases need an award and reject letter. Not done yet.", "Pembelian secara Tawaran memerlukan Award and Reject Letter. Selesai.":"Tender purchases need an award and reject letter. Done.", "Pembelian secara Tawaran memerlukan Award and Reject Letter. Belum selesai.":"Tender purchases need an award and reject letter. Not done yet.", "Document Tender":"Tender document", "Document Tender belum selesai":"Tender document not done", "Document Tender Sebutharga":"Quotation tender document", "Document Tender Tawaran":"Tender document", "Pembelian secara Sebutharga memerlukan Document Tender. Selesai.":"Quotation purchases need a tender document. Done.", "Pembelian secara Sebutharga memerlukan Document Tender. Belum selesai.":"Quotation purchases need a tender document. Not done yet.", "Pembelian secara Tawaran memerlukan Document Tender. Selesai.":"Tender purchases need a tender document. Done.", "Pembelian secara Tawaran memerlukan Document Tender. Belum selesai.":"Tender purchases need a tender document. Not done yet.", "Dokumen tawaran sebelum Borang 601":"Tender documents before Form 601", "No. Tender":"Tender no.", "Tajuk Tender":"Tender title", "Tarikh Dikeluarkan / Iklan":"Issue / advert date", "Tarikh Tutup Tender":"Tender closing date", "Dokumen Tender belum selesai":"Tender document not done", "Belum selesai.":"Not done yet.",
  "Minit Permohonan kepada PPU belum selesai":"Request minute not done", "Menunggu Minit Sokongan":"Waiting for support minute",
  "Minit Sokongan: tidak disokong":"Support minute: not supported",
  "Tiada minit yang tertunggak. Pemberitahuan Minit Permohonan kepada PPU muncul di sini untuk pembelian secara Tawaran atau Sebutharga.":"No minutes outstanding. Application minute to PPU reminders for tender or quotation purchases show here.",
  "Tapis jenis pembelian":"Filter by purchase type", "Tapis kaedah pembelian":"Filter by purchase method"
});
const EN_ROLE = {Pemerhati:"Viewer", Penyunting:"Editor", Pentadbir:"Admin", Bos:"Boss"};
const UNIT = {Hari:["day","days"], Minggu:["week","weeks"], Bulan:["month","months"], Tahun:["year","years"]};
const trIn = x => trText(x) ?? x.replace(/Invois/g,"Invoice");
const EN_RX = [
  [/^Catatan (.+):$/, (m,a)=>`Remarks ${trIn(a)}:`],
  [/^Baki (B\$[\d,.]+)$/, "Balance $1"],
  [/^Melebihi anggaran (B\$[\d,.]+)$/, "Over budget by $1"],
  [/^(\d+) pembelian belum dipilih Tajuk Perbelanjaan\.$/, (m,n)=>`${n} purchase${n==="1"?"":"s"} without an expenditure head.`],
  [/^Dibatalkan di (.+)$/, (m,a)=>`Cancelled at ${trIn(a)}`],
  [/^Folder "(.+)" di OneDrive belum dikongsi dengan (.+)\. Minta pemilik sistem berkongsi folder itu dengan anda, kemudian cuba lagi\.$/, "The \"$1\" OneDrive folder hasn’t been shared with $2 yet. Ask the system owner to share it with you, then try again."],
  [/^Akaun (.+) bukan akaun (.+)\. Log masuk dengan akaun sekolah anda\.$/, "$1 isn’t a $2 account. Sign in with your school account."],
  [/^Gunakan akaun Microsoft sekolah anda \((.+)\)\.$/, "Use your school Microsoft account ($1)."],
  [/^(.+) disalin ke OneDrive\.$/, "$1 copied to OneDrive."],
  [/^(.+) melebihi 1 MB, jadi tidak disalin ke OneDrive\. Fail masih disimpan dalam sistem\.$/, "$1 is over 1 MB, so it wasn’t copied to OneDrive. It’s still saved in the system."],
  [/^OneDrive menolak (.+)\. Pastikan anda mempunyai akses edit ke folder Sistem Pemantauan Pembelian\.$/, "OneDrive refused $1. Make sure you have edit access to the Sistem Pemantauan Pembelian folder."],
  [/^(.+) tidak dapat disalin ke OneDrive\. Fail masih disimpan dalam sistem\.$/, "$1 couldn’t be copied to OneDrive. It’s still saved in the system."],
  [/^Belum ada fail (.+) dimuat naik\. Lampirkan fail di langkah (.+)\.$/, (m,a,b)=>`No ${trIn(a)} file uploaded yet. Attach it in the ${trIn(b)} step.`],
  [/^(\d+) fail$/, (m,n)=>`${n} file${n==="1"?"":"s"}`],
  [/^Kini di (.+), menunggu (\d+) hari atau (\d+) minggu$/, (m,a,n,w)=>`Now at ${trIn(a)}, waiting ${n} days or ${w} week${w==="1"?"":"s"}`], [/^Kini di (.+), menunggu (\d+) hari$/, (m,a,n)=>`Now at ${trIn(a)}, waiting ${n} day${n==="1"?"":"s"}`],
  [/^Kini di (.+)$/, (m,a)=>`Now at ${trIn(a)}`],
  [/^Dokumen (\d+)\/(\d+)$/, "Documents $1/$2"],
  [/^(\d+) pembelian$/, (m,n)=>`${n} purchase${n==="1"?"":"s"}`],
  [/^Paparan: (.+)$/, (m,a)=>`Showing: ${trIn(a)}`],
  [/^Di langkah (.+)$/, (m,a)=>`At step ${trIn(a)}`],
  [/^Jumlah (B\$[\d,.]+)$/, "Total $1"],
  [/^Mengambil masa (\d+) hari selepas langkah sebelumnya\.$/, (m,n)=>`Took ${n} day${n==="1"?"":"s"} after the previous step.`],
  [/^Dokumen dimuat naik: (\d+) daripada (\d+) \(Indent, Delivery Order, Invois\)\. Masih diperlukan: (.+)\.$/, (m,a,b,c)=>`Documents uploaded: ${a} of ${b} (Indent, Delivery Order, Invoice). Still needed: ${c.replace(/Invois/g,"Invoice")}.`],
  [/^(\d+) (Hari|Minggu|Bulan|Tahun)$/, (m,n,u)=>`${n} ${UNIT[u][n==="1"?0:1]}`],
  [/^Selamat datang, (.+)$/, "Welcome, $1"],
  [/^(.*), (Pemerhati|Penyunting|Pentadbir|Bos)$/, (m,a,r)=>`${a}, ${EN_ROLE[r]}`],
  [/^Menunggu di (.+)$/, (m,a)=>`Waiting at ${trIn(a)}`],
  [/^(.+): semua 6 langkah selesai dan dokumen Indent, Delivery Order dan Invois telah dimuat naik\.$/, "$1: all 6 steps are done and the Indent, Delivery Order and Invoice documents are uploaded."],
  [/^(.+): muat naik dokumen (.+)\.$/, (m,a,b)=>`${a}: upload the ${b.replace(/Invois/g,"Invoice")} document.`],
  [/^(.+): (\d+) hari sejak langkah sebelumnya\.$/, (m,a,n)=>`${a}: ${n} day${n==="1"?"":"s"} since the previous step.`],
  [/^Memaparkan (\d+) daripada (\d+) rekod terkini\.$/, "Showing $1 of the latest $2 records."],
  [/^Memuat naik (.+)…$/, "Uploading $1…"],
  [/^Tidak dapat memuat naik (.+)\. Gunakan PDF, JPG atau PNG di bawah 20 MB\.$/, "Couldn’t upload $1. Use PDF, JPG or PNG under 20 MB."],
  [/^Peranan anda kini (.+)\.$/, (m,r)=>`Your role is now ${EN_ROLE[r]||r}.`],
  [/^(.+) ditambah sebagai (.+)\.$/, (m,a,r)=>`${a} added as ${EN_ROLE[r]||r}.`],
  [/^Membaca (.+)… ini boleh mengambil masa sehingga seminit\.$/, "Reading $1… this can take up to a minute."],
  [/^(.+): tidak dikenal pasti sebagai dokumen pembelian, jadi tiada maklumat diisi\.$/, "$1: not recognised as a purchase document, so nothing was filled."],
  [/^(.+): dibaca sebagai (.+), (\d+) maklumat diisi(.*)\.$/, (m,f,t,n,rest)=>`${f}: read as ${({"sebutharga":"quotation","nota penghantaran (DO)":"delivery order","invois":"invoice"})[t]||t}, filled ${n} detail${n==="1"?"":"s"}${rest.replace(" dan dilampirkan pada "," and attached to ").replace(", tetapi fail tidak dapat dilampirkan",", but the file couldn’t be attached").replace(". Fail Word tidak dilampirkan; simpan sebagai PDF untuk menyimpan salinan",". Word files aren’t attached; save as PDF to keep a copy").replace(/Invois/g,"Invoice")}.`],
  [/^(.+): (gunakan|tiada|pembaca|kebenaran|terlalu|butiran|imej|fail ini) (.+)$/, (m,f,w,rest)=>`${f}: ${trText(w+" "+rest) ?? w+" "+rest}`],
  [/^Ditambah (.+)$/, "Added $1"],
  [/^Sebagai (.+)$/, (m,r)=>`As ${(EN_ROLE[r.charAt(0).toUpperCase()+r.slice(1)]||r).toLowerCase()}`],
  [/^cth\. (.+)$/, "e.g. $1"],
  [/^(.+): (.+), selesai (.+)\. Klik untuk membuka langkah ini\.$/, (m,c,w,dt)=>`${trIn(c)}: ${trIn(w)}, done ${dt}. Click to open this step.`],
  [/^(.+): (.+), (selesai|dalam proses|belum bermula)\. Klik untuk membuka langkah ini\.$/, (m,c,w,st)=>`${trIn(c)}: ${trIn(w)}, ${({"selesai":"done","dalam proses":"in progress","belum bermula":"not started"})[st]}. Click to open this step.`]
];
EN_RX.push(
  [/^(\d+) pembelian dijumpai: (\d+) baharu, (\d+) akan dikemas kini\.$/, "$1 purchases found: $2 new, $3 to be updated."],
  [/^(\d+) pembelian diimport\.$/, "$1 purchases imported."],
  [/^(\d+) pembelian diimport sebelum ralat berlaku\. Cuba lagi\.$/, "$1 purchases imported before an error. Try again."],
  [/^Bajet (Pembelian Sekolah|Pembelian Office) (\d{4}) belum ditetapkan\.(.*)$/, (m,c,y,rest)=>`${trIn(c)} ${y} budget not set yet.${rest?" Press Manage budget to add it.":""}`],
  [/^(Pembelian Sekolah|Pembelian Office) (\d{4})$/, (m,c,y)=>`${trIn(c)} ${y}`],
  [/^Jumlah bajet (Pembelian Sekolah|Pembelian Office) (\d{4}): (.+)$/, (m,c,y,v)=>`${trIn(c)} ${y} budget total: ${v}`],
  [/^Jumlah (B\$[\d,.]+) \/ (B\$[\d,.]+)$/, "Total $1 / $2"],
  [/^(\d+) pembelian (\d{4}) belum dipilih Tajuk Perbelanjaan\.$/, "$1 purchase(s) in $2 have no expenditure head yet."],
  [/^Tahun (\d{4}) ditambah dengan tajuk dan jumlah (\d{4})\. Kemas kini jumlah baharu, kemudian simpan\.$/, "Year $1 added with the heads and amounts from $2. Update the new amounts, then save."],
  [/^– Tiada bajet (Pembelian Sekolah|Pembelian Office) (\d{4}) –$/, (m,c,y)=>`– No ${trIn(c)} ${y} budget –`],
  [/^(.+): sediakan Minit Sokongan sebelum Award and Reject Letter\.$/, "$1: prepare the support minute before the award and reject letter."],
  [/^(.+): semak Minit Sokongan sebelum meneruskan pembelian\.$/, "$1: check the support minute before going ahead."],
  [/^(\d+) daripada (\d+) pembelian$/, "$1 of $2 purchases"],
  [/^Amaran: jumlah invois (B\$[\d,.]+) tidak sama dengan Jumlah Tuntutan Indent (B\$[\d,.]+)$/, "Warning: invoice total $1 doesn’t match the Indent claim amount $2"],
  [/^(.+): (\d+) maklumat (.+) diisi$/, (m,a,n,c)=>`${a}: filled ${n} ${trIn(c)} detail${n==="1"?"":"s"}`],
  [/^(.+): tidak dapat dibaca$/, "$1: couldn’t be read"],
  [/^Tidak dapat memuat naik (.+)\. Gunakan PDF, Word, Excel, JPG atau PNG\.$/, "Couldn’t upload $1. Use PDF, Word, Excel, JPG or PNG."],
  [/^(.+) melebihi 10 MB\. Gunakan fail yang lebih kecil\.$/, "$1 is over 10 MB. Use a smaller file."],
  [/^Menyediakan (.+)…$/, "Preparing $1…"],
  [/^(.+) ialah fail (Excel|Word)\. Muat turun untuk membukanya\.$/, "$1 is a $2 file. Download it to open it."],
  [/^Jumlah (B\$[\d,.]+) sesuai untuk (.+)\.$/, (m,a,b)=>`A total of ${a} fits ${trIn(b)}.`],
  [/^Jumlah (B\$[\d,.]+): pilih (.+)\.$/, (m,a,b)=>`Total ${a}: choose ${trIn(b)}.`],
  [/^Tukar ke (.+)$/, (m,a)=>`Switch to ${trIn(a)}`],
  [/^Pilih (Pembelian Terus|Sebutharga|Tawaran)$/, (m,a)=>`Choose ${trIn(a)}`],
  [/^Tender ditutup dalam (\d+) hari \((.+)\)\.$/, (m,n,d)=>`Tender closes in ${n} day${n==="1"?"":"s"} (${d}).`],
  [/^Tender ditutup hari ini \((.+)\)\.$/, "Tender closes today ($1)."],
  [/^Tarikh tutup telah lepas (\d+) hari \((.+)\)\.$/, (m,n,d)=>`Closing date passed ${n} day${n==="1"?"":"s"} ago (${d}).`],
  [/^(.+): (\d+) hari lagi, ditutup pada (.+)\.$/, (m,a,n,d)=>`${a}: ${n} day${n==="1"?"":"s"} left, closes on ${d}.`],
  [/^(.+): tender ditutup hari ini \((.+)\)\.$/, "$1: the tender closes today ($2)."],
  [/^(.+): ditutup pada (.+)\. Tandakan Tender Closing Date selesai\.$/, "$1: closed on $2. Mark Tender Closing Date as done."],
  [/^(.+): masukkan tarikh tutup supaya peringatan boleh dihantar\.$/, "$1: enter the closing date so reminders can be sent."],
  [/^Pembelian secara (Sebutharga|Tawaran) memerlukan Minit Permohonan kepada PPU\. (Selesai|Belum selesai)\.$/, (m,a,n)=>`${a==="Tawaran"?"Tender":"Quotation"} purchases need a application minute to PPU. ${n==="Selesai"?"Done.":"Not done yet."}`],
  [/^(.+) \((Sebutharga|Tawaran)\): sediakan dan hantar Minit Permohonan kepada PPU\.$/, (m,a,b)=>`${a} (${b==="Tawaran"?"tender":"quotation"}): prepare and send the request minute.`],
  [/^(.+) \((Sebutharga|Tawaran)\): (\d+) hari sejak Minit Permohonan kepada PPU\.$/, (m,a,b,n)=>`${a} (${b==="Tawaran"?"tender":"quotation"}): ${n} day${n==="1"?"":"s"} since the request minute.`],
  [/^(.+) \((Sebutharga|Tawaran)\): Minit Sokongan belum diterima\.$/, (m,a,b)=>`${a} (${b==="Tawaran"?"tender":"quotation"}): support minute not received yet.`],
  [/^(.+) \((Sebutharga|Tawaran)\): semak Minit Sokongan sebelum meneruskan pembelian\.$/, (m,a,b)=>`${a} (${b==="Tawaran"?"tender":"quotation"}): check the support minute before going ahead.`],
  [/^(Minit Permohonan kepada PPU|Minit Sokongan \/ T606|Minit Sokongan|Document Tender|Advert|Tender Closing Date|Evaluation Tender|Award and Reject Letter|Acceptance Letter From Vendor) ✓$/, (m,a)=>`${({"Minit Permohonan kepada PPU":"Application minute to PPU","Minit Sokongan / T606":"Support minute / T606","Minit Sokongan":"Support minute","Document Tender":"Tender document","Advert":"Advert","Tender Closing Date":"Tender closing date","Evaluation Tender":"Tender evaluation","Award and Reject Letter":"Award and reject letter","Acceptance Letter From Vendor":"Acceptance letter from vendor"})[a]} ✓`]
);
function trText(t){
  const s = String(t).trim(); if(!s) return null;
  if(Object.prototype.hasOwnProperty.call(EN, s)) return String(t).replace(s, EN[s]);
  for(const [rx, rp] of EN_RX){ if(rx.test(s)) return String(t).replace(s, s.replace(rx, rp)); }
  return null;
}

const BOX_EN = {"Dokumen Tender":"Tender document","Iklan":"Advert","Tarikh Tutup Tender":"Tender closing date","Penilaian Tender":"Tender evaluation","Minit Sokongan / T606":"Support minute / T606","Minit Sokongan":"Support minute","Surat Setuju Terima dan Penolakan":"Award and reject letter","Surat Penerimaan daripada Pembekal":"Acceptance letter from vendor","Minit Permohonan kepada PPU":"Application minute to PPU"};
Object.assign(EN, BOX_EN, {
  "Syarikat Berjaya":"Winning company", "Syarikat Ditolak":"Rejected companies", "Nama Syarikat (Pembekal)":"Company name (vendor)",
  "Iklan belum selesai":"Advert not done", "Senarai Rujukan":"References", "Dokumen 601":"Form 601 documents", "Permintaan daripada E-mel atau Minit":"Request from e-mail or minute", "Permintaan E-mel / Minit":"Request e-mail / minute", "(pilihan)":"(optional)", "Pilihan. Muat naik e-mel atau minit permintaan jika ada.":"Optional. Upload the request e-mail or minute if there is one.", "Tiada fail.":"No files.", "Dibuat oleh":"Created by", "- Pilih -":"- Choose -", "Dikira sendiri":"Worked out for you", "Mesin Fotostat":"Photocopy Machine", "Bayaran terkini lengkap":"Latest payment complete", "Surat Setuju Terima kepada Pembekal":"Award Letter to Vendor", "Surat Penerimaan daripada Pembekal":"Acceptance Letter From Vendor", "Acceptance Letter From Vendor":"Acceptance Letter From Vendor", "Nota Penghantaran (DO)":"Delivery Order", "Sewaan Tahunan / Bulanan":"Yearly / Monthly Rental", "Tajuk 2F Penyewaan":"2F Rental head", "Tajuk perbelanjaan 2F Penyewaan dipilih secara automatik. Butiran sewaan dipaparkan di bawah.":"The 2F Rental expenditure head is selected automatically. The rental details are shown below.", "Tajuk perbelanjaan 2F dipilih secara automatik. Isi butiran sewaan di bawah. Sewaan boleh sudah bermula pada tahun lepas atau sedang berjalan.":"The 2F expenditure head is selected automatically. Fill in the rental details below. The rental may have started last year or already be running.", "Jenis sewaan":"Type of rental", "Laptop dan Desktop":"Laptop and Desktop", "Sewaan bermula (bulan)":"Rental started (month)", "Tempoh sewaan":"Rental period", "Tahun":"Years", "Bulan":"Months", "Bilangan unit":"Number of units", "Harga seunit (B$)":"Price per unit (B$)", "Lain-lain (huraian)":"Others (description)", "Harga seunit ialah harga":"The unit price is", "sebulan":"per month", "setahun":"per year", "Jumlah sewaan sebulan (taip sendiri jika berbeza)":"Monthly rental total (type it if different)", "Bayaran sewaan dari bulan":"Rental payment from month", "hingga bulan (ikut invois pembekal)":"to month (follow the vendor invoice)", "Rujukan Indent":"Indent reference", "Rujukan Delivery Order":"Delivery Order reference", "Rujukan Invois":"Invoice reference", "Dokumen":"Documents", "Surat Setuju Terima":"Award letter", "601 yang diluluskan":"Approved 601", "602 yang diluluskan":"Approved 602", "Sewaan selesai":"Rental completed", "Menu utama":"Main menu", "Kewangan":"Finance", "Senarai":"Lists", "Pentadbiran":"Administration", "Bantuan":"Help", "Surat Setuju Terima / Penolakan":"Award / Rejection Letters", "Nombor daripada pembelian dimasukkan sendiri dan ditanda “Auto”. Nombor yang sama digunakan dua kali ditanda dengan amaran.":"Numbers from purchases are added automatically and marked “Auto”. A number used twice is marked with a warning.", "Minit Pembatalan":"Cancellation Minute", "Minit pembatalan pembelian":"Purchase cancellation minute", "Pembelian ini dibatalkan. Isi minit pembatalan. Selesai.":"This purchase is cancelled. Fill in the cancellation minute. Done.", "Pembelian ini dibatalkan. Isi minit pembatalan. Belum selesai.":"This purchase is cancelled. Fill in the cancellation minute. Not done yet.", "Tender terbuka":"Open tender", "Melalui laman web, Instagram dan Facebook":"Through the website, Instagram and Facebook", "cth. (042) JKT YSHHB/SH/BTM/2026":"e.g. (042) JKT YSHHB/SH/BTM/2026", "Nombor Rujukan Sebutharga / Tender":"Quotation / Tender reference no.", "No. Rujukan Tender":"Tender reference no.", "Tarikh Rujukan":"Reference date", "Perkara / Butiran":"Subject / details", "No. rujukan sebutharga atau tender":"Quotation or tender reference number", "Isi nombor rujukan sebutharga / tender. Selesai.":"Enter the quotation / tender reference number. Done.", "Isi nombor rujukan sebutharga / tender. Belum selesai.":"Enter the quotation / tender reference number. Not done yet.", "Semua pembuat":"All creators", "Tapis pembuat pembelian":"Filter by creator", "cth. Zulfa Zaini":"e.g. Zulfa Zaini", "Tarikh tidak sah. Guna format 17-Nov-2026.":"Invalid date. Use the format 17-Nov-2026.", "Bulan tidak sah. Guna format Nov-2026.":"Invalid month. Use the format Nov-2026.", "Pilih tarikh":"Pick a date", "Pilih bulan":"Pick a month", "Rujukan T-607":"T-607 reference", "Tambah pembekal secara manual":"Add supplier manually", "Tambah pembekal":"Add supplier", "Sunting pembekal":"Edit supplier", "Nama syarikat":"Company name", "No. Sijil":"Certificate no.", "Sah dari":"Valid from", "Hingga":"Until", "Manual":"Manual", "Ditambah manual":"Added manually", "Sila isi nama syarikat.":"Please fill in the company name.", "No. sijil mesti nombor (sekurang-kurangnya 3 digit).":"The certificate no. must be a number (at least 3 digits).", "Tarikh sah dari dan hingga diperlukan.":"Both the valid-from and until dates are needed.", "Tarikh hingga mesti selepas tarikh sah dari.":"The until date must be after the valid-from date.", "Pembekal ditambah.":"Supplier added.", "Pembekal dikemas kini.":"Supplier updated.", "Pembekal dibuang.":"Supplier removed.", "Tidak dapat menyimpan pembekal. Cuba lagi.":"Could not save the supplier. Try again.", "Tidak dapat membuang pembekal. Cuba lagi.":"Could not remove the supplier. Try again.", "Hanya pentadbir boleh menambah pembekal.":"Only administrators can add suppliers.", "Tekan sekali lagi untuk membuang":"Press once more to remove", "Menambah pembekal secara manual":"Added a supplier manually", "Mengubah pembekal manual":"Edited a manual supplier", "Membuang pembekal manual":"Removed a manual supplier", "Bos":"Boss", "Bos (boleh sunting semua dan meluluskan 601)":"Boss (can edit everything and approve 601)", "Kelulusan Bos":"Boss approval", "Belum dihantar":"Not sent yet", "Borang 601 perlu diluluskan oleh Bos sebelum diteruskan. Bos akan menyemak butiran dahulu.":"Form 601 must be approved by the Boss before it can go ahead. The Boss will check the details first.", "Hantar untuk kelulusan Bos":"Send for Boss approval", "Hantar semula untuk kelulusan":"Send again for approval", "Simpan pembelian dahulu, kemudian hantar untuk kelulusan.":"Save the purchase first, then send it for approval.", "Menunggu kelulusan Bos":"Waiting for Boss approval", "Terima":"Accept", "Tolak":"Reject", "Sebab penolakan (wajib jika menolak)":"Reason for rejecting (required)", "Sebab penolakan":"Reason for rejecting", "Diluluskan":"Approved", "601 boleh diteruskan.":"601 can go ahead.", "Diubah selepas kelulusan":"Changed after approval", "Butiran 601 telah diubah selepas diluluskan. Hantar semula untuk kelulusan Bos.":"The 601 details were changed after approval. Send it again for Boss approval.", "Ditolak":"Rejected", "Tiada kelulusan diperlukan":"No approval needed", "Pembelian ini dibuat sebelum sistem kelulusan Bos.":"This purchase was made before the Boss approval system.", "Belum ada pengguna dengan peranan Bos. Tambah Bos di menu Pengguna.":"No user has the Boss role yet. Add a Boss in the Users menu.", "Perlu kelulusan Bos dahulu":"Boss approval needed first", "Permintaan kelulusan dihantar kepada Bos.":"Approval request sent to the Boss.", "601 diluluskan.":"601 approved.", "601 ditolak.":"601 rejected.", "Sila nyatakan sebab penolakan.":"Please give the reason for rejecting.", "Simpan perubahan pada Borang 601 dahulu.":"Save your changes to Form 601 first.", "Hanya Bos boleh memberi kelulusan.":"Only the Boss can give approval.", "Tidak dapat menyimpan kelulusan. Cuba lagi.":"Could not save the approval. Try again.", "Butiran 601 diubah selepas kelulusan. Hantar semula untuk kelulusan Bos.":"The 601 details were changed after approval. Send it again for Boss approval.", "Borang 601 perlu diluluskan oleh Bos sebelum ditandakan selesai.":"Form 601 must be approved by the Boss before it is marked done.", "601 diluluskan":"601 approved", "601 ditolak":"601 rejected", "Kelulusan":"Approval", "Tiada kelulusan tertunggak. Pemberitahuan kelulusan Borang 601 muncul di sini.":"No approvals waiting. Form 601 approval notices appear here.", "601 menunggu kelulusan anda":"601 awaiting your approval", "Butiran 601 diubah selepas kelulusan":"601 details changed after approval", "Memohon kelulusan 601":"Requested 601 approval", "Meluluskan 601":"Approved 601", "Menolak 601":"Rejected 601", "Minit Sokongan / T606":"Support minute / T606", "Minit Permohonan kepada PPU":"Application minute to PPU", "Minit Sokongan / T-606":"Support minute / T-606", "Minit Variation Order / T-613":"Variation Order minute / T-613", "Tambah rujukan":"Add reference", "Sunting rujukan":"Edit reference", "Cari rujukan…":"Search references…", "Rujukan":"Reference", "Perkara":"Subject", "Tiada rujukan lagi.":"No references yet.", "Rujukan ini sudah wujud.":"This reference already exists.", "Rujukan disalin.":"Reference copied.", "Rujukan disimpan.":"Reference saved.", "Rujukan dipadam.":"Reference deleted.", "Sila isi rujukan.":"Please fill in the reference.", "Tekan sekali lagi untuk padam":"Press once more to delete", "Tidak dapat menyimpan rujukan. Cuba lagi.":"Could not save the reference. Try again.", "Tidak dapat memadam rujukan. Cuba lagi.":"Could not delete the reference. Try again.", "Anda tidak mempunyai kebenaran untuk mengubah rujukan.":"You do not have permission to change references.", "Menambah rujukan minit":"Added a minute reference", "Mengubah rujukan minit":"Edited a minute reference", "Memadam rujukan minit":"Deleted a minute reference", "Hanya pentadbir boleh menukar tarikh Hijrah.":"Only administrators can change the Hijri date.", "Tetapan tarikh Hijrah":"Hijri date settings", "Tambah 601 lain (Varian Order)":"Add another 601 (Variation Order)", "Tambah 601 lain (Tambah budget)":"Add another 601 (Add budget)", "Varian Order (601 tambahan)":"Variation Order (additional 601)", "Tambah Budget (601 tambahan)":"Add Budget (additional 601)", "Borang 601 (Varian Order)":"Form 601 (Variation Order)", "Borang 601 (Tambah Budget)":"Form 601 (Add Budget)", "Tarikh 601":"601 date", "Tajuk Perbelanjaan":"Expenditure head", "Anggaran yang diluluskan (B$)":"Approved budget (B$)", "Pratonton borang dengan butiran Varian Order ini.":"Preview of the form with the details of this Variation Order.", "Pratonton borang dengan butiran Tambah Budget ini.":"Preview of the form with the details of this Add Budget.", "Laporan Anggaran":"Budget Report", "Laporan semua tajuk":"Report for all heads", "Laporan":"Report", "Pilih anggaran untuk melihat semua pembelian di bawahnya, lengkap dengan butiran barang. Laporan boleh dicetak atau dimuat turun sebagai PDF.":"Choose a budget to see every purchase under it, with the item details. The report can be printed or saved as a PDF.", "Tajuk Perbelanjaan":"Expenditure head", "Semua tajuk":"All heads", "Tunjuk butiran barang (kuantiti dan harga)":"Show item details (quantity and price)", "Papar laporan":"Show report", "Semua pembelian di bawah anggaran ini. Muat turun PDF atau cetak.":"Every purchase under this budget. Download the PDF or print.", "LAPORAN ANGGARAN PERBELANJAAN":"BUDGET EXPENDITURE REPORT", "Tahun":"Year", "Anggaran":"Budget", "Perbelanjaan":"Expenditure", "Baki":"Balance", "No. Fail / Tarikh":"File no. / Date", "Tarikh":"Date", "Butiran Pembelian":"Purchase details", "Pemohon / Bahagian":"Applicant / Division", "Pembekal":"Supplier", "Kaedah":"Method", "Jumlah (B$)":"Amount (B$)", "Jumlah kecil":"Subtotal", "Jumlah perbelanjaan":"Total expenditure", "Tiada pembelian untuk tajuk ini.":"No purchases under this head.", "Semua tajuk perbelanjaan":"All expenditure heads", "Tiada tajuk perbelanjaan dipilih":"No expenditure head chosen", "Muat naik senarai terkini (PDF)":"Upload latest list (PDF)", "Gantikan senarai ini dengan fail PDF yang terkini.":"Replace this list with the latest PDF file.", "Semak senarai baharu":"Check the new list", "Gunakan senarai ini":"Use this list", "Senarai setakat":"List as at", "Pembekal dijumpai":"Suppliers found", "Pembekal baharu":"New suppliers", "Dikeluarkan daripada senarai":"Removed from the list", "Maklumat berubah":"Details changed", "Membaca fail PDF…":"Reading the PDF file…", "Hanya pentadbir boleh memuat naik senarai pembekal.":"Only administrators can upload the supplier list.", "Fail mesti dalam format PDF.":"The file must be a PDF.", "Tidak dapat membaca jadual pembekal daripada fail ini. Pastikan ia senarai pembekal YSHHB dalam format PDF.":"Could not read the supplier table from this file. Make sure it is the YSHHB supplier list as a PDF.", "Tetapan":"Settings", "Penyesuaian tarikh Hijrah":"Hijri date adjustment", "Gunakan jika tarikh Hijrah berbeza daripada pengumuman rasmi. Perubahan dipaparkan kepada semua pengguna sistem.":"Use this when the Hijri date differs from the official announcement. The change is shown to all users of the system.", "Tarikh sistem (tanpa penyesuaian)":"System date (no adjustment)", "Tarikh dipaparkan":"Date shown", "Penyesuaian (hari)":"Adjustment (days)", "Atau pilih tarikh Hijrah hari ini":"Or choose today\u2019s Hijri date", "Tetapkan semula":"Reset", "Simpan penyesuaian":"Save adjustment", "Belum pernah diubah.":"Never changed.", "Hanya pentadbir boleh menukar tetapan.":"Only administrators can change settings.", "Tarikh itu terlalu jauh daripada tarikh sistem (maksimum 5 hari).":"That date is too far from the system date (maximum 5 days).", "Tetapan disimpan. Tarikh Hijrah dikemas kini untuk semua pengguna.":"Settings saved. The Hijri date is updated for all users.", "Tidak dapat menyimpan ke storan kongsi. Cuba lagi.":"Could not save to the shared storage. Try again.", "SYSHHB IT Sistem Pemantauan Pembelian":"SYSHHB IT Purchase Tracker", "Eksport / Import":"Export / Import", "Muat turun semua pembelian sebagai fail yang boleh dibuka dalam Excel.":"Download every purchase as a file that opens in Excel.", "Tambah atau kemas kini pembelian daripada fail CSV.":"Add or update purchases from a CSV file.", "Ringkasan":"Summary", "baru sebentar tadi":"just now", "Utama":"Home", "Lagi":"More", "Cari pembelian\u2026":"Search purchases\u2026", "Terbaharu":"Recently added", "Lihat semua":"View all", "Belum ada pembelian.":"No purchases yet.", "Tanpa tajuk":"Untitled", "Menu utama":"Main menu", "Cari pembelian":"Search purchases", "Salin mesej untuk pemilik sistem":"Copy a message for the system owner", "E-mel pemilik sistem":"E-mail the system owner", "Mesej disalin":"Message copied", "Kongsi folder":"Share folder", "Folder OneDrive sistem dikongsi secara automatik apabila pengguna ditambah. Jika seseorang masih melihat \"Belum ada akses\", tekan Kongsi folder pada namanya.":"The system\u2019s OneDrive folder is shared automatically when a user is added. If someone still sees \"No access yet\", press Share folder next to their name.", "Tempoh tutup, dikira dari tarikh dikeluarkan":"Closing period, counted from the issue date", "7 Hari (1 Minggu)":"7 Days (1 Week)", "14 Hari (2 Minggu)":"14 Days (2 Weeks)", "1 Hari":"1 Day", "3 Hari":"3 Days", "Senarai Pembekal":"Supplier list", "Senarai Pembekal Berdaftar":"Registered Suppliers", "Cari nama syarikat atau no. sijil\u2026":"Search company name or certificate no\u2026", "Sijil sah":"Valid certificates", "Sijil tamat tempoh":"Expired certificates", "Nama Pembekal":"Supplier name", "No. Sijil":"Certificate no.", "Sah dari":"Valid from", "Hingga":"Until", "Sah":"Valid", "Tamat tempoh":"Expired", "Belum sah":"Not valid yet", "Pilih":"Select", "Salin":"Copy", "No. sijil disalin":"Certificate no. copied", "Tiada padanan":"No match", "Tiada padanan dalam senarai pembekal":"No match in the supplier list", "Lihat senarai penuh\u2026":"See the full list\u2026", "Pilih daripada senarai":"Choose from the list", "Tekan satu baris untuk memilih syarikat itu.":"Press a row to choose that company.", "Tekan Salin untuk menyalin no. sijil.":"Press Copy to copy the certificate no.", "Jemputan e-mel belum selesai":"E-mail invitation not done", "Tender tertutup":"Closed tender", "Tender tertutup:":"Closed tender:", "Jemputan melalui e-mel sahaja, tiada iklan":"Invitation by e-mail only, no advert", "Ya, jemputan melalui e-mel sahaja (tiada iklan)":"Yes, by e-mail invitation only (no advert)", "Eksport CSV":"Export CSV", "Import CSV":"Import CSV", "Semua pembelian dari permohonan hingga invois.":"Every purchase from the request to the invoice.", "Perlu perhatian":"Needs attention", "Menunggu lebih 30 hari":"Waiting more than 30 days", "Tender ditutup dalam 3 hari":"Tender closing within 3 days", "Jenis pembelian belum dipilih":"Purchase type not set", "Prestasi":"Performance", "selesai dalam 30 hari":"completed in the last 30 days", "hari purata untuk siap":"days on average to complete", "selesai kesemuanya":"completed in total", "Pembelian baharu, 14 hari terakhir":"New purchases, last 14 days", "1 atau 10-20":"1 or 10-20", "Nombor, atau julat seperti 10-20":"A number, or a range like 10-20", "Taip jumlah":"Type the total", "Sehingga B$5,000":"Up to B$5,000", "B$5,001 hingga B$25,000":"B$5,001 to B$25,000", "B$25,001 ke atas":"B$25,001 and above", "Pasang Aplikasi":"Install app", "Pasang":"Install", "Pasang SYSHHB Pembelian pada peranti anda untuk akses pantas dan paparan skrin penuh.":"Install SYSHHB Pembelian on your device for quick access and a full-screen view.", "Aplikasi dipasang.":"App installed.", "Aplikasi belum dipasang. Pasang aplikasi":"App not installed. Install the app", "Pasang pada iPhone / iPad":"Install on iPhone / iPad", "Buka laman ini dalam Safari.":"Open this page in Safari.", "Tekan butang Kongsi (petak dengan anak panah ke atas).":"Tap the Share button (the square with an up arrow).", "Pilih Tambah ke Skrin Utama, kemudian Tambah.":"Choose Add to Home Screen, then Add.", "Gambaran Keseluruhan":"Overview", "Alat":"Tools", "Papan Pemuka":"Dashboard", "Anggaran":"Budget", "Pembelian":"Purchases", "Panduan":"User guide", "Buka menu":"Open menu", "Membaca teks daripada imej…":"Reading text from the image…", "Belum dipilih":"Not set", "Dokumen belum dapat dipaparkan":"The document can\u2019t be shown right now", "Cuba lagi":"Try again", "Semak sambungan internet anda, kemudian tekan Cuba lagi.":"Check your internet connection, then press Try again.", "Semak sambungan internet anda, kemudian tekan Cuba lagi. Anda juga boleh menggunakan Buka di OneDrive atau Muat turun.":"Check your internet connection, then press Try again. You can also use Open in OneDrive or Download.", "Fail ini mungkin belum dikongsi dengan anda, atau telah dialih. Minta pemilik sistem menyemak perkongsian folder OneDrive, atau gunakan Buka di OneDrive.":"This file may not have been shared with you, or it was moved. Ask the system owner to check the OneDrive folder sharing, or use Open in OneDrive.", "Tender dibuka hari ini":"Tender opens today", "Tender akan dibuka":"Tender opening soon", "Tender dijadualkan":"Tender scheduled", "Tender sedang berjalan":"Tender in progress", "Tiada peringatan tender. Tarikh dikeluarkan dan tarikh tutup tender dipantau di sini, termasuk peringatan 3, 2 dan 1 hari sebelum tender dibuka dan ditutup.":"No tender reminders. Tender issue and closing dates are monitored here, with reminders 3, 2 and 1 days before a tender opens and closes.", "Tender":"Tender", "LAPORAN PEMBELIAN":"PURCHASE REPORT", "1. Ringkasan":"1. Summary", "Tajuk pembelian":"Purchase title", "Anggaran diluluskan":"Approved budget", "Jumlah pembelian":"Purchase total", "Tempoh keseluruhan":"Total duration", "Semua langkah selesai":"All steps completed", "Selesai, semua dokumen lengkap":"Completed, all documents attached", "2. Senarai barang":"2. Items", "Bil.":"No.", "Keterangan":"Description", "Harga seunit":"Unit price", "Jumlah keseluruhan":"Grand total", "3. Ulasan keperluan":"3. Justification", "Langkah":"Step", "Belum":"Not done", "Jumlah dimohon":"Amount requested", "Ulasan keperluan":"Justification", "Nama fail":"File name", "Tiada barang direkodkan":"No items recorded", "Tiada dokumen dilampirkan.":"No documents attached.", "Untuk":"For", "Dalam anggaran":"Within budget", "Borang 601":"Form 601", "Borang 602":"Form 602", "No Sijil Pembekal":"Supplier certificate no.", "cth. 2 Minggu":"e.g. 2 Weeks", "cth. 3F - Peralatan ICT (Pejabat)":"e.g. 3F - ICT Equipment (Office)", "cth. Laman web Yayasan, Pelita Brunei":"e.g. Yayasan website, Pelita Brunei", "cth. S26/336 bertarikh 11/09/2026":"e.g. S26/336 dated 11/09/2026", "Minit sokongan keputusan penilaian sebelum surat setuju terima":"Minute supporting the evaluation result before the award letter", "No. Rujukan Surat Setuju Terima":"Award letter ref. no.", "Bulan / Tahun Surat Setuju Terima":"Award letter month / year", "Surat setuju terima kepada syarikat berjaya dan surat penolakan kepada syarikat lain":"Award letter to the winning company and reject letters to the others", "Surat penerimaan daripada syarikat berjaya":"The winning company’s acceptance letter", "Salinan Surat Setuju Terima":"Copy of award letter", "Jumlah boleh diubah secara manual":"Total can be changed manually", "cth. 1 Tahun":"e.g. 1 Year", "cth. Pembelian 6 Type C Dongle":"e.g. Purchase of 6 Type C dongles", "Surat Penerimaan daripada Pembekal belum diterima":"Acceptance letter from vendor not received"
});
{ const BN = Object.keys(BOX_EN).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"), mt = m=>m==="Tawaran"?"tender":"quotation";
  EN_RX.unshift(
    [new RegExp(`^(${BN}) (Sebutharga|Tawaran)$`), (m,a,b)=>`${BOX_EN[a]} (${mt(b)})`],
    [new RegExp(`^Pembelian secara (Sebutharga|Tawaran) memerlukan (${BN})\\. (Selesai|Belum selesai)\\.$`), (m,a,b,c)=>`${a==="Tawaran"?"Tender":"Quotation"} purchases need: ${BOX_EN[b].replace(/^\w/, ch=>ch.toLowerCase()).replace(/\bmd\b/,"MD")}. ${c==="Selesai"?"Done.":"Not done yet."}`],
    [new RegExp(`^(${BN}) belum selesai$`), (m,a)=>`${BOX_EN[a]} not done`],
    [new RegExp(`^(${BN}) \u2713$`), (m,a)=>`${BOX_EN[a]} \u2713`],
    [/^(.+): iklankan tawaran \/ sebutharga sebelum Surat Setuju Terima dan Penolakan\.$/, "$1: advertise the tender / quotation before the award and reject letter."],
    [/^(.+): nilai tawaran yang diterima sebelum Surat Setuju Terima dan Penolakan\.$/, "$1: evaluate the bids received before the award and reject letter."],
    [/^(.+): sediakan Minit Sokongan sebelum Surat Setuju Terima dan Penolakan\.$/, "$1: prepare the support minute before the award and reject letter."],
    [/^(.+): hantar surat setuju terima dan surat penolakan sebelum Borang 601\.$/, "$1: send the award and reject letters before Form 601."],
    [/^(.+): tunggu surat penerimaan daripada syarikat berjaya sebelum Borang 601\.$/, "$1: wait for the winning company\u2019s acceptance letter before Form 601."],
    [/^(.+): lengkapkan Dokumen Tender sebelum Borang 601\.$/, "$1: complete the tender document before Form 601."],
    [/^(.+): tender ditutup pada (.+)\.$/, "$1: tender closes on $2."],
    [/^(.+): ditutup pada (.+)\. Tandakan Tarikh Tutup Tender selesai\.$/, "$1: closed on $2. Mark Tender closing date as completed."],
    [/^(.+) — Anggaran (B\$[\d,.]+)$/, "$1 — Budget $2"],
    [/^(\d+) hari \((.+) hingga (.+)\)$/, (m,n,a,c)=>`${n} day${n==="1"?"":"s"} (${a} to ${c})`],
    [/^Laporan dijana pada (.+)$/, "Report generated on $1"],
    [/^(\d)\. Langkah proses$/, "$1. Process steps"],
    [/^(\d)\. Dokumen dilampirkan$/, "$1. Attached documents"],
    [/^Surat setuju terima: (.+)$/, "Award letter: $1"], [/^Surat penolakan: (.+)$/, "Reject letter: $1"]
  );
}
{ const dy = n=>`${n} day${n==="1"?"":"s"}`;
  EN_RX.unshift(
    [/^(.+): dibuka dalam (\d+) hari \((.+?)\)(?:, ditutup (.+))?\.$/, (m,a,n,i,c)=>`${a}: opens in ${dy(n)} (${i})${c?`, closes ${c}`:""}.`],
    [/^(.+): tender dibuka hari ini \((.+?)\)(?:, ditutup (.+))?\.$/, (m,a,i,c)=>`${a}: the tender opens today (${i})${c?`, closes ${c}`:""}.`],
    [/^(.+): ditutup dalam (\d+) hari \((.+?)\)(?:, dibuka (.+))?\.$/, (m,a,n,c,i)=>`${a}: closes in ${dy(n)} (${c})${i?`, opened ${i}`:""}.`],
    [/^(.+): tender ditutup hari ini \((.+?)\)(?:, dibuka (.+))?\.$/, (m,a,c,i)=>`${a}: the tender closes today (${c})${i?`, opened ${i}`:""}.`],
    [/^(.+): akan dibuka (.+?) \(dalam (\d+) hari\)(?:, ditutup (.+))?\.$/, (m,a,i,n,c)=>`${a}: opens ${i} (in ${dy(n)})${c?`, closes ${c}`:""}.`],
    [/^(.+): dikeluarkan (.+?), ditutup (.+?) \((\d+) hari lagi\)\.$/, (m,a,i,c,n)=>`${a}: issued ${i}, closes ${c} (${dy(n)} left).`]
  );
}
EN_RX.unshift([/^(-?\d+) hari$/, "$1 days"], [/^Butiran: ralat (\d+)(.*)$/, "Details: error $1$2"], [/^Butiran: (.+)$/, "Details: $1"]);
EN_RX.unshift(
  [/^Membaca teks daripada imej \((\d+)%\)\u2026$/, "Reading text from the image ($1%)\u2026"],
  [/^(.*) Amaran: teks dibaca daripada imej dengan keyakinan (\d+)%, semak semua maklumat dengan teliti\.$/, (m,a,n)=>`${trText(a)||a} Warning: the text was read from an image with only ${n}% confidence, check every detail carefully.`],
  [/^(.*) Teks dibaca daripada imej \(keyakinan (\d+)%\), semak maklumat\.$/, (m,a,n)=>`${trText(a)||a} The text was read from an image (${n}% confidence), check the details.`],
  [/^(.*) \(amaran: imej kurang jelas, keyakinan (\d+)%, semak dengan teliti\)$/, (m,a,n)=>`${trText(a)||a} (warning: the image is unclear, ${n}% confidence, check carefully)`]
);
EN_RX.unshift([/^(\d+) aktif daripada (\d+) pembelian\.$/, "$1 active of $2 purchases."]);
EN_RX.unshift([/^(.+): hantar jemputan tender tertutup melalui e-mel sebelum Surat Setuju Terima dan Penolakan\.$/, "$1: send the closed-tender invitations by e-mail before the award and reject letters."]);
EN_RX.unshift(
  [/^Berdaftar\. Sijil sah sehingga (.+)\.$/, "Registered. Certificate valid until $1."],
  [/^Sijil tamat tempoh pada (.+)\.$/, "Certificate expired on $1."],
  [/^Sijil sah mulai (.+)\.$/, "Certificate valid from $1."],
  [/^Nama ini berdaftar dengan No\. Sijil (.+)\.$/, "This name is registered with certificate no. $1."],
  [/^No\. Sijil ini milik (.+)\.$/, "This certificate no. belongs to $1."],
  [/^Tiada dalam senarai pembekal berdaftar \(senarai sehingga (.+)\)\.$/, "Not in the registered supplier list (list as at $1)."],
  [/^Senarai sehingga (.+)\. (\d+) pembekal\.$/, "List as at $1. $2 suppliers."], [/^Senarai sehingga (.+)\. (\d+) pembekal \(termasuk (\d+) ditambah manual\)\.$/, "List as at $1. $2 suppliers (including $3 added manually)."], [/^No\. Sijil YSHHB\/SP\/(\d+) sudah ada dalam senarai \((.+)\)\.$/, "Certificate no. YSHHB/SP/$1 is already in the list ($2)."], [/^Nama ini sudah ada dalam senarai dengan No\. Sijil (.+)\.$/, "This name is already in the list with certificate no. $1."],
  [/^Menunjukkan (\d+) daripada (\d+)\. Taip untuk menapis\.$/, "Showing $1 of $2. Type to filter."],
  [/^(\d+) pembekal$/, "$1 suppliers"]
);
EN_RX.unshift(
  [/^Folder OneDrive dikongsi dengan (.+)\.$/, "OneDrive folder shared with $1."],
  [/^Tidak dapat berkongsi folder dengan (.+) secara automatik \((.+)\)\. Kongsi folder itu dalam OneDrive secara manual\.$/, "Could not share the folder with $1 automatically ($2). Share it in OneDrive manually."]
);
EN_RX.unshift(
  [/^(\d+) pembelian dalam sistem\. Carian mencari tajuk, pembekal, no\. PO, no\. Delivery Order dan sebutharga\.$/, "$1 purchases in the system. Search finds the title, supplier, PO no., Delivery Order no. and quotation."],
  [/^(\d+) min lalu$/, "$1 min ago"], [/^(\d+) jam lalu$/, "$1 h ago"], [/^(\d+) hari lalu$/, "$1 days ago"]
);
EN_RX.unshift([/^Dijana pada (.+) oleh (.*)$/, "Generated on $1 by $2"], [/^Muka surat (\d+) \/ (\d+)$/, "Page $1 / $2"], [/^\+(\d+) item lain$/, "+$1 more items"], [/^Tahun (\d{4}) · (.+)$/, "Year $1 · $2"], [/^(.+) \(sambungan\)$/, "$1 (continued)"], [/^Dikemas kini oleh (.+) pada (.+)$/, "Last updated by $1 on $2"], [/^Pembelian: (.+)$/, "Purchase: $1"], [/^Nombor (\d+) sudah wujud dalam senarai ini\. Sila gunakan nombor lain\.$/, "Number $1 already exists in this list. Please use another number."], [/^Rujukan ini sudah wujud\. Sila gunakan rujukan lain\.$/, "This reference already exists. Please use another reference."], [/^Format: (.+)$/, "Format: $1"], [/^Tiada pembuat \((\d+)\)$/, "No creator ($1)"], [/^(.+): (.+) menghantar Borang 601 untuk kelulusan\.$/, "$1: $2 sent Form 601 for approval."], [/^(.+): diluluskan oleh (.+)\.$/, "$1: approved by $2."], [/^(.+): ditolak oleh (.+)\. Sebab: (.*)$/, "$1: rejected by $2. Reason: $3"], [/^(.+): hantar semula untuk kelulusan Bos\.$/, "$1: send it again for Boss approval."], [/^Dihantar oleh (.+) pada (\d{2}-[A-Za-z]{3}-\d{4})$/, "Sent by $1 on $2"], [/^Diluluskan oleh (.+) pada (\d{2}-[A-Za-z]{3}-\d{4})$/, "Approved by $1 on $2"], [/^Ditolak oleh (.+) pada (\d{2}-[A-Za-z]{3}-\d{4})\. Sebab: (.*)$/, "Rejected by $1 on $2. Reason: $3"], [/^1 pembelian menunggu kelulusan anda\. Tekan untuk menapis\.$/, "1 purchase is waiting for your approval. Tap to filter."], [/^(\d+) pembelian menunggu kelulusan anda\. Tekan untuk menapis\.$/, "$1 purchases are waiting for your approval. Tap to filter."], [/^Fail: (.+)$/, "File: $1"], [/^Hanya (\d+) pembekal dibaca, jauh lebih sedikit daripada senarai semasa \((\d+)\)\. Semak fail anda\.$/, "Only $1 suppliers were read, far fewer than the current list ($2). Check your file."], [/^(\d+) baris tidak dapat dibaca: (.+)$/, "$1 rows could not be read: $2"], [/^Senarai pembekal dikemas kini: (\d+) pembekal$/, "Supplier list updated: $1 suppliers"]);
const ID_EN = {usersDone:"Done"};
let trBusy = false;
const SKIP = "#pvPages, script, style, #meName";
function trTree(root){
  if(LANG!=="en" || !root) return;
  trBusy = true;
  try{
    const doText = n=>{
      const el = n.parentElement; if(!el || el.closest(SKIP)) return;
      const out = (ID_EN[el.id] && n.nodeValue.trim()==="Selesai") ? ID_EN[el.id] : trText(n.nodeValue);
      if(out!=null && out!==n.nodeValue){ if(n.__ms===undefined) n.__ms = n.nodeValue; n.nodeValue = out; }
    };
    if(root.nodeType===3){ doText(root); return; }
    if(root.nodeType!==1 && root.nodeType!==9) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n; while((n = w.nextNode())) doText(n);
    const els = root.querySelectorAll ? [root, ...root.querySelectorAll("[placeholder],[aria-label],[title]")] : [];
    els.forEach(el=>{
      if(!el.getAttribute || el.closest(SKIP)) return;
      ["placeholder","aria-label","title"].forEach(a=>{
        const v = el.getAttribute(a); if(!v) return;
        const o = trText(v);
        if(o!=null && o!==v){ (el.__msA ||= {}); if(el.__msA[a]===undefined) el.__msA[a] = v; el.setAttribute(a, o); }
      });
    });
  } finally { trBusy = false; }
}
function untrTree(){
  trBusy = true;
  try{
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n; while((n = w.nextNode())) if(n.__ms!==undefined){ n.nodeValue = n.__ms; n.__ms = undefined; }
    document.querySelectorAll("*").forEach(el=>{ if(el.__msA){ Object.entries(el.__msA).forEach(([a,v])=>el.setAttribute(a,v)); el.__msA = null; } });
  } finally { trBusy = false; }
}
new MutationObserver(muts=>{
  if(trBusy || LANG!=="en") return;
  for(const m of muts){
    if(m.type==="childList") m.addedNodes.forEach(trTree);
    else if(m.type==="characterData") trTree(m.target);
    else if(m.type==="attributes") trTree(m.target);
  }
}).observe(document.body, {childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:["placeholder","aria-label","title"]});
function applyLang(){
  document.documentElement.lang = LANG==="en" ? "en" : "ms";
  document.documentElement.dataset.lang = LANG;
  document.title = LANG==="en" ? "SYSHHB IT Purchase Tracker" : "SYSHHB IT Sistem Pemantauan Pembelian";
  $("#btnLang").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed", String(b.dataset.lang===LANG)));
  untrTree();
  try{ render(); }catch(e){}
  if(LANG==="en") trTree(document.body);
}

/* ---------- Light / dark mode ---------- */
const darkMQ = matchMedia("(prefers-color-scheme: dark)");
function isDark(){ const t = document.documentElement.dataset.theme; return t ? t==="dark" : darkMQ.matches; }
function applyTheme(){
  const d = isDark();
  document.documentElement.dataset.dark = d ? "1" : "0";
  const b = $("#btnTheme"); if(!b) return;
  const lbl = d ? "Tukar ke mod cerah" : "Tukar ke mod gelap";
  b.setAttribute("aria-label", lbl); b.title = lbl;
  b.setAttribute("aria-pressed", String(d));
}
(function(){ try{ const t = localStorage.getItem("apt-theme"); if(t==="dark"||t==="light") document.documentElement.dataset.theme = t; }catch(e){} })();
darkMQ.addEventListener?.("change", applyTheme);

/* ---------- Storage ---------- */
function persistLocal(){ try{ localStorage.setItem(LS_KEY, JSON.stringify(items)); }catch(e){} }
function loadLocal(){ try{ return JSON.parse(localStorage.getItem(LS_KEY)||"[]"); }catch(e){ return []; } }
function applyMode(){
  $("#btnNew").hidden = !canEdit;
  $("#mode").textContent = col ? (isBoss ? "Bos" : isAdmin ? "Pentadbir" : canEdit ? "Penyunting" : "Pemerhati, lihat sahaja") : "Disimpan pada peranti ini";
  $("#btnUsers").hidden = !(col && isAdmin);
  $("#btnAudit").hidden = !(col && isAdmin);
  $("#btnSettings").hidden = !(col && (isAdmin || (me && me.isOwner)));
  $("#hcHijriSet").hidden = !(col && (isAdmin || (me && me.isOwner)));
  if(typeof featMode === "function") featMode();
  render();
}
async function init(){
  items = loadLocal(); canEdit = true; applyMode();
  if(!window.claude || !claude.use) return;
  claude.use("sample").then(sf=>{ sampleFn = sf; applyMode(); }).catch(()=>{});
  try{
    db = await claude.use("db");
    if(!db) return;
    const user = userCap = await claude.use("user");
    me = user ? await user.me() : {id:null, name:"", avatarUrl:"", isOwner:false};
    shareAdmin = !!(me.isOwner || me.canEdit);
    applyRole(shareAdmin ? "admin" : "viewer");
    col = db.collection("purchases");
    memCol = db.collection("members");
    auditCol = db.collection("audit");
    presCol = db.collection("presence");
    trashCol = db.collection("trash"); commentsCol = db.collection("comments"); assignCol = db.collection("assign");
    items = []; applyMode();
    showMe();
    if(!shareAdmin){
      if(!me.id){ gateNoId(); return; }
      const snap = await memCol.doc(me.id).get().catch(()=>null);
      const mine = snap && snap.exists ? {...snap.data(), id: me.id} : null;
      if(!mine){ gateDenied(); return; }
      applyRole(mine?.role || "viewer");
      applyMode();
    }
    if(canEdit){ try{ assets = await claude.use("assets"); }catch(e){ assets=null; } }
    memCol.onSnapshot(snap=>{
      members = snap.docs.map(d=>({...d.data(), id:d.id}));
      if(!shareAdmin && me.id){
        const mine = members.find(m=>m.id===me.id);
        if(!mine){ gateDenied(); return; }
        const r = mine?.role || "viewer";
        if(r!==myRole){
          applyRole(r); applyMode();
          if(canEdit && !assets) claude.use("assets").then(a=>{ assets = a; }).catch(()=>{});
          if(isAdmin){ subscribeAudit(); subscribePresence(); }
          toast(`Peranan anda kini ${ROLE_NAME[r]}.`);
        }
      }
      if($("#usersDlg").open) renderMembers();
    }, ()=>{});
    if(isAdmin){ subscribeAudit(); subscribePresence(); }
    await new Promise(res=>gateLogin(res));
    startPresence();
    featStart();
    db.collection("settings").onSnapshot(snap=>{ const d = snap.docs.find(x=>x.id==="budgets"); if(d){ loadBudgets(d.data().years); render(); } const h = snap.docs.find(x=>x.id==="hijri"); if(h && window.applyHijriOffset){ const v = h.data(); window.applyHijriOffset(v.offset, {by: v.by, at: v.updated}); } const sd = snap.docs.find(x=>x.id==="suppliers"); if(sd && window.applyRemoteSuppliers) window.applyRemoteSuppliers(sd.data()); const sm = snap.docs.find(x=>x.id==="suppliersManual"); if(sm && window.applyManualSuppliers) window.applyManualSuppliers(sm.data()); }, ()=>{});
    try{ db.collection("minit").onSnapshot(snap=>{ window.applyMinitRows(snap.docs.map(d=>({...d.data(), id:d.id}))); }, ()=>{}); }catch(e){}
    let firstSnap = true;
    col.onSnapshot(snap=>{
      const before = new Set(items.filter(isComplete).map(i=>i.id));
      items = snap.docs.map(d=>cleanItem({...d.data(), id:d.id}));
      if(!firstSnap){ const nw = items.find(i=>isComplete(i) && !before.has(i.id)); if(nw) celebrate(nw); }
      firstSnap = false;
      render();
      try{ pidBackfill(); }catch(e){}
      try{ window.__splash.hide(); }catch(e){}
    },
      ()=>toast("Sambungan ke data terputus. Muat semula untuk cuba lagi."));
  }catch(e){}
}

/* ---------- Install the app (Chrome, Edge, Android, iPhone and iPad) ---------- */
(function(){
  let dp = window.__dip || null;
  const FLAG = "apt-app-installed", DISMISS = "apt-install-dismissed";
  const ls = {get:k=>{ try{ return localStorage.getItem(k); }catch(e){ return null; } }, set:(k,v)=>{ try{ localStorage.setItem(k, v); }catch(e){} }, del:k=>{ try{ localStorage.removeItem(k); }catch(e){} }};
  const standalone = ()=>["standalone","fullscreen","minimal-ui"].some(m=>matchMedia(`(display-mode: ${m})`).matches) || navigator.standalone === true;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const available = ()=>!standalone() && ((dp && true) || (isIOS && ls.get(FLAG) !== "1"));
  function paint(){
    const on = available();
    $("#btnInstall").hidden = !on; $("#tbDot").hidden = !on;
    $("#installBanner").hidden = !(on && Date.now() > (+ls.get(DISMISS) || 0));
  }
  async function install(){
    if(dp){
      const ev = dp; dp = null; window.__dip = null;
      try{ ev.prompt(); const r = await ev.userChoice; if(r && r.outcome === "accepted"){ ls.set(FLAG, "1"); toast("Aplikasi dipasang."); } else dp = ev; }catch(e){ dp = ev; }
    } else if(isIOS){ $("#iosDlg").showModal(); }
    paint();
  }
  $("#ibCrest").src = IMG_CREST2;
  $("#btnInstall").onclick = install; $("#ibInstall").onclick = install;
  $("#ibClose").onclick = ()=>{ ls.set(DISMISS, String(Date.now() + 7*24*3600*1000)); paint(); };
  $("#iosClose").onclick = ()=>$("#iosDlg").close();
  addEventListener("dip-ready", ()=>{ dp = window.__dip; ls.del(FLAG); paint(); });
  addEventListener("appinstalled", ()=>{ dp = null; ls.set(FLAG, "1"); paint(); toast("Aplikasi dipasang."); });
  try{ matchMedia("(display-mode: standalone)").addEventListener("change", paint); }catch(e){}
  paint();
})();

/* ---------- Registered supplier list: choose a company and its certificate number follows ---------- */
let SUPPLIERS_AS_AT = "2026-03-16";
let SUPPLIERS = [["Kontraktor Halim Duraman","240001","2024-05-20","2027-05-19"],["Impian Reka Bina Sdn Bhd","240002","2024-05-20","2027-05-19"],["Ezy Printing Services & Trading Co Sdn Bhd","240003","2024-05-20","2027-05-19"],["Mohan's Carpet Palace","240004","2024-05-20","2027-05-19"],["Adinah's Couture","240005","2024-05-20","2027-05-19"],["Nurfauzie Contractor","240006","2024-05-20","2027-05-19"],["Syarikat Tripple P Sdn Bhd","240007","2024-05-20","2027-05-19"],["Kontraktor Hj Duraman Hj Hashim Dan Anak Anak","240008","2024-05-20","2027-05-19"],["Cris Yhene Welding & Construction Sdn Bhd","240009","2024-05-20","2027-05-19"],["Rajiya Interior And Construction Sdn Bhd","240010","2024-05-20","2027-05-19"],["P.U.B.M Quantity Surveyors","240011","2024-05-20","2027-05-19"],["Rezqan Wasian Sdn Bhd","240012","2024-05-20","2027-05-19"],["Shukz Zas Studio","240013","2024-05-20","2027-05-19"],["Kanta Trading Company","240014","2024-05-20","2027-05-19"],["Q1 Interior Enterprise","240015","2024-05-20","2027-05-19"],["A.B.M.S Sdn Bhd","240016","2024-05-20","2027-05-19"],["Biovitality Medical Supplies","240017","2024-05-20","2027-05-19"],["Rudi Lee, Annie Kon & Associates","240018","2024-05-20","2027-05-19"],["Mong Grafx Enterprise","240019","2024-05-20","2027-05-19"],["Azure Technologies","240020","2024-05-20","2027-05-19"],["Azutech Sdn Bhd","240021","2024-05-20","2027-05-19"],["Borneo Printers & Trading Sdn Bhd","240022","2024-05-27","2027-05-26"],["Syarikat Najim","240023","2024-05-27","2027-05-26"],["Interhouse Company","240024","2024-05-27","2027-05-26"],["Sico Berjaya Sdn Bhd","240025","2024-05-27","2027-05-26"],["Maldiah Enterprise","240026","2024-05-27","2027-05-26"],["Perunding Primareka","240027","2024-05-27","2027-05-26"],["Court Pioneer Company","240028","2024-05-27","2027-05-26"],["Berjaya Suria Advertising","240029","2024-05-27","2027-05-26"],["Hoons Collection","240030","2024-05-27","2027-05-26"],["Diameter Arch Metal Company","240031","2024-05-27","2027-05-26"],["S&W Enterprise","240032","2024-05-27","2027-05-26"],["Danawan Technologies Sdn Bhd","240033","2024-05-27","2027-05-26"],["Pustaka Remaja Sdn Bhd","240034","2024-05-27","2027-05-26"],["Syarikat Teras Maju Bookstore Sdn Bhd","240035","2024-05-27","2027-05-26"],["Visual Pro Enterprise","240036","2024-05-27","2027-05-26"],["Apace Services","240037","2024-05-27","2027-05-26"],["Aewon Garment & Embroidery","240038","2024-06-04","2027-06-03"],["Kosh Sdn Bhd","240039","2024-06-04","2027-06-03"],["Mc.Quipp Technisell Marketing Sdn Bhd","240040","2024-06-04","2027-06-03"],["Y.M RM Enterprise & Gallaria YMRM","240041","2024-06-04","2027-06-03"],["Hj Basar Sdn Bhd","240042","2024-06-04","2027-06-03"],["Indramas Sdn Bhd","240043","2024-06-04","2027-06-03"],["Tyya Trading Company","240044","2024-06-04","2027-06-03"],["Madnol Contractor","240045","2024-06-04","2027-06-03"],["Tronic Engineering Co.","240046","2024-06-04","2027-06-03"],["673SHOP Enterprise","240047","2024-06-04","2027-06-03"],["Nazmi Textile Mall","240048","2024-06-04","2027-06-03"],["Perusahaan Mazroni BKP dan rakan-rakan","240049","2024-06-04","2027-06-03"],["Pro-Team Construction & Trading Sdn Bhd","240050","2024-06-04","2027-06-03"],["Kontraktor Rifaei Hj Yusop Bersaudara","240051","2024-06-04","2027-06-03"],["PABS Contractor","240052","2024-06-04","2027-06-03"],["Alimen Enterprise","240053","2024-06-04","2027-06-03"],["Ambience Wedding Planner And Event Management","240054","2024-06-04","2027-06-03"],["Bata Store","240055","2024-06-04","2027-06-03"],["Bismi Enterprise","240056","2024-06-04","2027-06-03"],["PARM Sdn Bhd","240057","2024-06-04","2027-06-03"],["Ryoden (B) Sdn Bhd","240058","2024-06-04","2027-06-03"],["BRUNEI HOTEL SDN BHD","240059","2024-06-04","2027-06-03"],["Jaludkhayra Enterprise","240060","2024-06-03","2027-06-02"],["Fotoson Services","240061","2024-06-03","2027-06-02"],["ICITIC Technology Sdn Bhd","240062","2024-06-03","2027-06-02"],["HTG Services Sdn Bhd","240063","2024-06-03","2027-06-02"],["Hotel Associates Sendirian Berhad - Radisson Hotel Brunei Darussalam","240064","2024-08-14","2027-08-13"],["L.S. Kai Care","240065","2024-06-07","2027-06-06"],["Syarikat Muqtazza","240066","2024-06-07","2027-06-06"],["Imperial Eagle Enterprise","240067","2024-06-07","2027-06-06"],["Mahajaya Sdn Bhd","240068","2024-06-07","2027-06-06"],["Simply Sayang Enterprise","240069","2024-06-07","2027-06-06"],["Rahayu Catering Services","240070","2024-06-07","2027-06-06"],["Royal Brunei Catering Sdn Bhd","240071","2024-06-07","2027-06-06"],["Hongkiat Trading & Company","240072","2024-06-07","2027-06-06"],["Aifa Sdn Bhd","240073","2024-06-07","2027-06-06"],["Tuah Luqman Construction","240074","2024-06-07","2027-06-06"],["CF Learning Services Sdn Bhd","240075","2024-06-28","2027-06-27"],["A.S.M Sdn Bhd","240076","2024-06-28","2027-06-27"],["B.S. Syscom Technologies Sdn Bhd","240077","2024-06-28","2027-06-27"],["Diyanah Maimunah Enterprise","240078","2024-06-28","2027-06-27"],["The School Box Enterprise","240079","2024-06-28","2027-06-27"],["Booker International","240080","2024-06-28","2027-06-27"],["Syarikat Bumisaga","240081","2024-06-28","2027-06-27"],["Alley Frame-Maker","240082","2024-06-28","2027-06-27"],["Alsharjah Sdn Bhd","240083","2024-06-28","2027-06-27"],["Morsjaya Electrical Co. Sdn Bhd","240084","2024-06-28","2027-06-27"],["Brunei Press Sdn Bhd","240085","2024-06-28","2027-06-27"],["Mei Xing Enterprise","240086","2024-06-28","2027-06-27"],["Perusahaan Din Al-Islam BN","240087","2024-06-28","2027-06-27"],["BWN Design Enterprise","240088","2024-06-28","2027-06-27"],["Dcon Sdn Bhd","240089","2024-06-28","2027-06-27"],["Medicorp Sdn Bhd","240090","2024-06-28","2027-06-27"],["Pro-Builder Sdn Bhd","240091","2024-06-28","2027-06-27"],["Yappe Enterprise","240092","2024-06-28","2027-06-27"],["Fadil Al Rashid Enterprise","240093","2024-06-28","2027-06-27"],["Zulaiani Bin Hj Pundut","240094","2024-06-28","2027-06-27"],["Zulkifli Bin Awang Ali","240095","2024-06-28","2027-06-27"],["Indec Enterprise Sdn Bhd","240096","2024-06-28","2027-06-27"],["Syarikat Hajah Jamiah dan Anak-Anak","240097","2024-06-27","2027-06-26"],["Hjh Rosnani Hj Ratu Enterprise","240098","2024-06-27","2027-06-26"],["Ultra New Image Photo Studio","240099","2024-06-27","2027-06-26"],["Sauni Contractor","240100","2024-06-27","2027-06-26"],["Al-Tahirah Books And Stationery Sdn Bhd","240101","2024-06-27","2027-06-26"],["Empowerior Consultancy","240102","2024-06-27","2027-06-26"],["Samima Sdn Bhd","240103","2024-06-27","2027-06-26"],["B.T. Forwarding Sdn Bhd","240104","2024-06-27","2027-06-26"],["TSK Sdn Bhd","240105","2024-06-27","2027-06-26"],["Piasau Jaya Automotive Centre Sdn Bhd","240106","2024-06-27","2027-06-26"],["Ar-Razaq Kifayah Management","240107","2024-06-27","2027-06-26"],["Nastaeen Sdn Bhd","240108","2024-06-27","2027-06-26"],["Linimah Contractor","240109","2024-06-27","2027-06-26"],["Syarikat Rizq'Aisy","240110","2024-06-27","2027-06-26"],["Norsaimah Contractor","240111","2024-06-27","2027-06-26"],["ADC Borneo Whitestone Sdn. Bhd.","240112","2024-06-27","2027-06-26"],["TNC Landscaping Sdn Bhd","240113","2024-06-27","2027-06-26"],["Tati’s Catering Service","240114","2024-06-27","2027-06-26"],["Rentokil Initial (B) Sdn Bhd","240115","2024-06-27","2027-06-26"],["Dfinda Entertainment","240116","2024-06-27","2027-06-26"],["Wing Wah Glass & Aluminium","240117","2024-06-26","2027-06-25"],["Thomson Furniture Square Sdn Bhd","240118","2024-06-27","2027-06-26"],["Bluebird Sdn Bhd","240119","2024-06-27","2027-06-26"],["Onix Creative","240120","2024-06-27","2027-06-26"],["S-Hab Enterprise","240121","2024-06-27","2027-06-26"],["Dapur Emas Trading","240122","2024-06-27","2027-06-26"],["W.H Jaya Enterprise","240123","2024-06-27","2027-06-26"],["Muhammad Zeany Sdn Bhd","240124","2024-07-12","2027-07-11"],["Borneo Air Conditioning And Engineering Sdn Bhd","240125","2024-07-12","2027-07-11"],["Tip Paper Packaging & Printing Company","240126","2024-07-12","2027-07-11"],["Azm Nice Printing & Trading Company","240127","2024-07-12","2027-07-11"],["The Ruman Power Co","240128","2024-07-12","2027-07-11"],["Yi Ecomodern Solutions Sdn Bhd","240129","2024-07-12","2027-07-11"],["Menara EE Sdn Bhd","240130","2024-07-12","2027-07-11"],["Perusahaan Al-Mizan","240131","2024-07-12","2027-07-11"],["Quaezar Sdn Bhd","240132","2024-07-10","2027-07-09"],["Sri Berjaya Contractor","240133","2024-07-10","2027-07-09"],["Serikandi Management Services","240134","2024-07-10","2027-07-09"],["Tropika Jaya Sdn Bhd","240135","2024-07-10","2027-07-09"],["Brunei Store","240136","2024-07-10","2027-07-09"],["Evyd Technology Sdn Bhd","240137","2024-07-18","2027-07-17"],["Bersih Solutions","240138","2024-07-18","2027-07-17"],["Gomax Enterprise","240139","2024-07-18","2027-07-17"],["Syarikat Dyg. Norsiah Bte Tali Dan Anak Anak Serta Keluarga","240140","2024-07-18","2027-07-17"],["Jaya Hypermarket Sdn Bhd","240141","2024-07-18","2027-07-17"],["Milimewah Department Store Sdn Bhd","240142","2024-07-18","2027-07-17"],["Utama Grand Superstore","240143","2024-07-18","2027-07-17"],["Sparks Ventures Enterprise","240144","2024-07-18","2027-07-17"],["Usaha Laila Hamizah Binti Abdullah","240145","2024-07-18","2027-07-17"],["Activ8 Bn Digital Solutions","240146","2024-07-23","2027-07-22"],["Royal Plaza","240147","2024-07-25","2027-07-24"],["Star Lodge","240148","2024-08-06","2027-08-05"],["Bakerlyn Cake House","240149","2024-08-02","2027-08-01"],["Nasir Bin Abirin","240150","2024-08-02","2027-08-01"],["Aewon-Sherwood Protective Apparel (B) Sdn Bhd","240151","2024-08-02","2027-08-01"],["Alif Technologies Sdn Bhd","240152","2024-08-02","2027-08-01"],["Tech One Global Limited","240153","2024-08-02","2027-08-01"],["Haji Rias bin Rasmin","240154","2024-08-02","2027-08-01"],["Haszir Jaya Catering","240155","2024-08-02","2027-08-01"],["AES Engineering Sdn Bhd","240156","2024-08-02","2027-08-01"],["Showtime Creative Entertainment Services","240157","2024-08-02","2027-08-01"],["Labworks Digital Sdn Bhd","240158","2024-08-02","2027-08-01"],["ADF Mini Catering","240159","2024-08-02","2027-08-01"],["Edukit Business System","240160","2024-08-02","2027-08-01"],["Takaza Contractor","240161","2024-08-02","2027-08-01"],["Icarus Sdn Bhd","240162","2024-08-02","2027-08-01"],["Koperasi Rimbun Berhad","240163","2024-08-07","2027-08-06"],["Relentless Entertainment","240164","2024-08-07","2027-08-06"],["Little Bean Company","240165","2024-08-07","2027-08-06"],["AHO Globletrust Security Agency","240166","2024-08-07","2027-08-06"],["Rhymin & Partners Sdn Bhd","240167","2024-08-07","2027-08-06"],["Daiecharm Decor Sdn Bhd","240168","2024-08-07","2027-08-06"],["Asran Enterprise","240169","2024-08-07","2027-08-06"],["Digi-Mark Enterprise","240170","2024-08-07","2027-08-06"],["AIP Law","240171","2024-08-07","2027-08-06"],["Zaren Chocolatier","240172","2024-08-16","2027-08-15"],["Syarikat Rauyah bte Hj Moktar & Anak-anak","240173","2024-08-16","2027-08-15"],["Anys Trading","240174","2024-08-16","2027-08-15"],["AFS Company","240175","2024-08-16","2027-08-15"],["Syarikat Seri Asrami","240176","2024-08-16","2027-08-15"],["Go-Getters Courier Service","240177","2024-08-16","2027-08-15"],["Mega Harmony Electrical & Engineering Company","240178","2024-08-16","2027-08-15"],["AE Jaya Enterprise","240179","2024-08-16","2027-08-15"],["M.S.B Enterprise","240180","2024-08-16","2027-08-15"],["Bebeland Trading Company","240181","2024-08-16","2027-08-15"],["Decotex Enterprise Sdn Bhd","240182","2024-08-16","2027-08-15"],["Bujal Food Portal","240183","2024-08-16","2027-08-15"],["Industry HSE Group","240184","2024-08-16","2027-08-15"],["Elite Computer System Sdn Bhd","240185","2024-08-16","2027-08-15"],["Aneka Rasa Restaurant Catering","240186","2024-08-16","2027-08-15"],["Sajian Barakah","240187","2024-08-21","2027-08-20"],["Tn9 Event & Apparel","240188","2024-08-21","2027-08-20"],["K. N. Nursery (B) Sdn Bhd","240189","2024-08-21","2027-08-20"],["Qaseh Qai Enterprise","240190","2024-08-21","2027-08-20"],["SJES Enterprise","240191","2024-08-21","2027-08-20"],["Bobby Electrical Co Sdn Bhd","240192","2024-08-21","2027-08-20"],["Sherlington International Sdn Bhd","240193","2024-08-21","2027-08-20"],["Maju LSK Sdn Bhd","240194","2024-08-21","2027-08-20"],["Low San Hardware","240195","2024-08-21","2027-08-20"],["Expansys Technologies","240196","2024-08-21","2027-08-20"],["Syarikat Pengangkutan Heflina Fitriyah Nawirah","240197","2024-08-22","2027-08-21"],["R.E. Sdn Bhd","240198","2024-08-22","2027-08-21"],["A's Rezeki Berkat Catering","240199","2024-08-22","2027-08-21"],["Unitek Technosolutions Sdn Bhd","240200","2024-08-22","2027-08-21"],["Lim Siew Kam Enterprise","240201","2024-08-23","2027-08-22"],["Eman Enterprise","240202","2024-08-27","2027-08-26"],["Megamas Training Company Sdn Bhd","240203","2024-08-28","2027-08-27"],["Butik Zulaishah","240204","2024-08-28","2027-08-27"],["AMD United Transport","240205","2024-08-28","2027-08-27"],["H.A.D Technologies","240206","2024-08-28","2027-08-27"],["AMD Enterprise","240207","2024-08-28","2027-08-27"],["Rasa Ceria Cafe","240208","2024-08-28","2027-08-27"],["Auji Design Company","240209","2024-08-28","2027-08-27"],["Shun Wei Co Sdn Bhd","240210","2024-08-28","2027-08-27"],["R & T Electronic Enterprise","240211","2024-08-28","2027-08-27"],["Riza Printing","240212","2024-08-28","2027-08-27"],["Ya-Nur Restaurant","240213","2024-08-28","2027-08-27"],["Kamal Bin Awg Moksin Enterprise","240214","2024-08-28","2027-08-27"],["Dandelion Design & Printing","240215","2024-08-28","2027-08-27"],["Zulkader & Company","240216","2024-08-29","2027-08-28"],["Folec Communications (B) Sdn Bhd","240217","2024-08-29","2027-08-28"],["Creations By Karishma","240218","2024-08-29","2027-08-28"],["Sharqiaa@Ismalaila Enterprise","240219","2024-08-29","2027-08-28"],["Syarikat Ampuan Ibrahim Ampuan Haji Adol Dan Anak Anak","240220","2024-08-30","2027-08-29"],["Metusin Bin Haji Bakar","240221","2024-09-02","2027-09-01"],["Cityneon Displays & Construction Sdn Bhd","240222","2024-09-02","2027-09-01"],["Kontraktor Hamzah Halim & Anak-Anak","240223","2024-09-03","2027-09-02"],["Kofom Textile Company","240224","2024-08-30","2027-08-29"],["Best Eastern","240225","2024-08-30","2027-08-29"],["Hong Textiles","240226","2024-08-30","2027-08-29"],["Kolej IGS Sdn Bhd","240227","2024-09-03","2027-09-02"],["Hock Hung Hing Co.","240228","2024-09-04","2027-09-03"],["Ken Knowledge International Pte Ltd","240230","2024-09-04","2027-09-03"],["GL Extra Enterprise","240231","2024-09-05","2027-09-04"],["Syarikat Norhamizah Tengah & Anak-Anak","240232","2024-09-05","2027-09-04"],["Eomeoni AZ Enterprise","240233","2024-09-05","2027-09-04"],["Goldmyne Hardware Sdn Bhd","240234","2024-09-05","2027-09-04"],["Tekydoct Sdn Bhd","240235","2024-09-09","2027-09-08"],["Parvati Textiles Centre","240236","2024-09-09","2027-09-08"],["Indah M & N Enterprise","240237","2024-09-10","2027-09-09"],["Creavolution Design Enterprise","240238","2024-09-10","2027-09-09"],["Ridah Sports Sdn Bhd","240239","2024-09-10","2027-09-09"],["Masayun Enterprise","240240","2024-09-10","2027-09-09"],["Lifesaving Academy Company","240241","2024-09-10","2027-09-09"],["White Space Studio","240242","2024-09-10","2027-09-09"],["Spotech Marketing","240243","2024-09-18","2027-09-17"],["Nex.Us Tech Sdn Bhd","240244","2024-09-18","2027-09-17"],["Passion Ku Enterprise","240245","2024-09-18","2027-09-17"],["Syarikat Abd Rahim Rabaie Serta Keluarga","240246","2024-09-18","2027-09-17"],["ABDHAMIDHAR PHOTOGRAPHY","240247","2024-09-18","2027-09-17"],["Romadhoni Enterpirse","240248","2024-09-18","2027-09-17"],["Aptbility Sdn Bhd","240249","2024-09-20","2027-09-19"],["Lava Media","240250","2024-09-20","2027-09-19"],["Bemanfaat Management & Services","240251","2024-09-23","2027-09-22"],["My Favoureat Kopitiam","240252","2024-09-25","2027-09-24"],["CAMPURKITANI.BN ENTERPRISE","240253","2024-09-25","2027-09-24"],["Am Prolife Company","240254","2024-09-26","2027-09-25"],["Ken Travel & Trading Sdn Bhd","240255","2024-09-27","2027-09-26"],["Corporate Resources Management","240256","2024-10-01","2027-09-30"],["S.Naaz Sdn Bhd","240257","2024-10-01","2027-09-30"],["Perusahaan Jari-Jari Ku","240258","2024-10-01","2027-09-30"],["Marhamy Textiles","240259","2024-10-01","2027-09-30"],["Zoha Hn Enterprise","240260","2024-10-02","2027-10-01"],["Luckycharm Sdn Bhd","240261","2024-10-02","2027-10-01"],["Mes Mannequin Enterprise","240262","2024-10-02","2027-10-01"],["DE'IYAD COMPANY","240263","2024-10-02","2027-10-01"],["Star Com Enterprise","240264","2024-10-03","2027-10-02"],["Aisma Aishah Boutique & Tailoring","240265","2024-10-03","2027-10-02"],["Mosari Trading & Distributor Sdn Bhd","240266","2024-10-03","2027-10-02"],["Readnetwork","240267","2024-10-03","2027-10-02"],["Shin Yang Computer Sdn Bhd","240268","2024-10-03","2027-10-02"],["Tajul Trading Sdn Bhd","240269","2024-10-08","2027-10-07"],["Freme Travel Services Sdn Bhd","240270","2024-10-08","2027-10-07"],["Restoran Wisma","240271","2024-10-10","2027-10-09"],["Element21 Services","240272","2024-10-10","2027-10-09"],["Broadcast Media Production","240273","2024-10-11","2027-10-10"],["Syarikat Hayati","240274","2024-10-15","2027-10-14"],["Grand Management Company","240275","2024-10-15","2027-10-14"],["Corporate World Intelligence Sdn Bhd","240276","2024-10-16","2027-10-15"],["Printmartz Advertising","240277","2024-10-16","2027-10-15"],["LittleNana Co","240278","2024-10-16","2027-10-15"],["Izzy Does It Productions","240279","2024-10-17","2027-10-16"],["Photoplus Photographic Studio","240280","2024-10-17","2027-10-16"],["Faiq Amani Café","240281","2024-10-17","2027-10-16"],["Boustead Hotels & Resorts Sdn Bhd (Royale Chulan Kuala Lumpur)","240282","2024-10-18","2027-10-17"],["Nuralanur Company","240283","2024-10-22","2027-10-21"],["Chonggie Design & Solution","240284","2024-10-22","2027-10-21"],["Riza Fudhlana Enterprise","240285","2024-10-22","2027-10-21"],["Maju Jaya Sdn Bhd","240286","2024-10-25","2027-10-24"],["Fadil Al-Rashid Enterprise","240287","2024-10-28","2027-10-27"],["Trenlogic Sdn Bhd","240288","2024-10-28","2027-10-27"],["Khan’s Sdn Bhd","240289","2024-10-29","2027-10-28"],["Fihira Enterprise","240290","2024-10-29","2027-10-28"],["Communique Enterprise","240291","2024-10-30","2027-10-29"],["Bumitek Transportation Sdn Bhd","240292","2024-10-30","2027-10-29"],["Rizqaa Razzaq Laundry","240293","2024-11-05","2027-11-04"],["New MDS Enterprise","240294","2024-11-05","2027-11-04"],["D'Sunlit Sdn Bhd","240295","2024-11-05","2027-11-04"],["IBIC Sdn Bhd","240296","2024-11-05","2027-11-04"],["Q'S Pharmed Company","240297","2024-11-07","2027-11-06"],["Mobitech Solution","240298","2024-11-08","2027-11-07"],["Al Aryan Enterprise","240299","2024-11-08","2027-11-07"],["Hal-Haj Din Construction Company","240300","2024-11-11","2027-11-10"],["Happy Star Trading Company","240301","2024-11-13","2027-11-12"],["Jotech Advertising and Souvenir","240302","2024-11-20","2027-11-19"],["Fu Kui Chuan Furniture Workshop","240303","2024-11-20","2027-11-19"],["Atrar Contractor","240304","2024-11-20","2027-11-19"],["Dinzam Enterprise","240305","2024-11-20","2027-11-19"],["Brusin Trading Company Sdn Bhd","240306","2024-11-20","2027-11-19"],["Hikmath Sdn Bhd","240307","2024-11-22","2027-11-21"],["Azmee Enterprise","240308","2024-11-22","2027-11-21"],["Future Champ Company","240309","2024-11-22","2027-11-21"],["Project Printhub","240310","2024-11-26","2027-11-25"],["Kuang Wei Advertising and Displays Company","240312","2024-11-27","2027-11-26"],["Cosmopolitan College of Commerce and Technology Sdn Bhd","240313","2024-11-28","2027-11-27"],["Current Newspaper Agency","240314","2024-11-29","2027-11-28"],["Elwaed Sdn Bhd","240315","2024-12-02","2027-12-01"],["Little Gourmet","240316","2024-12-04","2027-12-03"],["Ry Prime (B) Sdn Bhd","240317","2024-12-05","2027-12-04"],["Nur As Salwaa Trading Company","240318","2024-12-13","2027-12-12"],["First Emporium & Supermarket","240319","2024-12-13","2027-12-12"],["Manzai Enterprise","240320","2024-12-13","2027-12-12"],["W.T Airconditioning And Electronics Suppliers And Services","240321","2024-12-16","2027-12-15"],["Yi An Photo Studio","240322","2024-12-19","2027-12-18"],["Tyne Solutions Sdn Bhd","240323","2024-12-20","2027-12-19"],["Cheng Xin Enterprise","240324","2024-12-27","2027-12-26"],["Kiulap Plaza Hotel","240325","2024-12-31","2027-12-30"],["Al Mohamadia Dates Company","240326","2024-12-31","2027-12-30"],["M.Star Sdn Bhd","250001","2025-01-02","2028-01-01"],["Establishment Nawadir Dates","250002","2025-01-02","2028-01-01"],["Markets Thomar Kontena Center","250003","2025-01-16","2028-01-15"],["Qasrun Nafis Publishing House","250004","2025-01-14","2028-01-13"],["The Ville Sdn Bhd","250005","2025-01-16","2028-01-15"],["Integrated Communications Sdn Bhd","250006","2025-01-17","2028-01-16"],["Sinaran Baru Hijrah Sdn Bhd","250007","2025-01-28","2028-01-27"],["Aewon Axotiq Creations","250008","2025-01-28","2028-01-27"],["Zalitul Contractor","250009","2025-01-28","2028-01-27"],["Gayah Enterprise","250010","2025-01-31","2028-01-30"],["The Scent Shop","250011","2025-02-06","2028-02-05"],["FS Create Company","250012","2025-02-07","2028-02-06"],["King of The Gym","250013","2025-02-17","2028-02-16"],["Concepts Commercial Supplies","250014","2025-02-19","2028-02-18"],["Wisa Company","250015","2025-02-20","2028-02-19"],["Litrato Photobooth Services","250016","2025-02-27","2028-02-26"],["Sri Nirwana Sound, Lighting & Event Management","250017","2025-02-27","2028-02-26"],["LePetit Art Supplies","250018","2025-03-06","2028-03-05"],["ATN Jaya Sdn Bhd","250019","2025-03-14","2028-03-13"],["Galuh Media","250020","2025-03-20","2028-03-19"],["Unibru Enterprise","250021","2025-03-27","2028-03-26"],["ANE Enterprise","250022","2025-04-16","2028-04-15"],["Syarikat Rosmawey","250023","2025-04-07","2028-04-06"],["AVL System","250024","2025-04-09","2028-04-08"],["Tarip Hj Hasbollah Sdn Bhd","250025","2025-04-09","2028-04-08"],["Onnie Restaurant & Catering","250026","2025-04-09","2028-04-08"],["Artis Tari Enterprise","250027","2025-04-09","2028-04-08"],["Siang Hiap Hin Motor Company","250028","2025-04-11","2028-04-10"],["Endah Suryanie Restaurant & Catering","250029","2025-04-11","2028-04-10"],["Marcus Evans (Malaysia) Sdn Bhd","250030","2025-04-16","2028-04-15"],["S.Q.A Sdn Bhd","250031","2025-04-16","2028-04-15"],["Gilden Contractor","250032","2025-04-16","2028-04-15"],["Megabina Group","250033","2025-04-24","2028-04-23"],["Zul Music","250034","2025-04-24","2028-04-23"],["Pg Mohammad Yusri Pg Hj Yahya","250035","2025-04-24","2028-04-23"],["Syafiq Abdillah","250036","2025-04-24","2028-04-23"],["Kian Seng Timber Company Sdn Bhd","250037","2025-04-24","2028-04-23"],["ITIS Wescot Technology Sdn Bhd","250038","2025-05-02","2028-05-01"],["Perusahaan Jaya Indah","250039","2025-05-09","2028-05-08"],["Bhuiyan Sdn Bhd","250040","2025-05-09","2028-05-08"],["PSP Sdn BHd","250041","2025-05-09","2028-05-08"],["Jurukos Bina Alam","250042","2025-05-09","2028-05-08"],["Prysm Agency","250043","2025-05-09","2028-05-08"],["Teratak Setiawan","250044","2025-05-15","2028-05-14"],["K.M.S.T Sdn Bhd","250045","2025-05-15","2028-05-14"],["Mori Enterprise","250046","2025-05-15","2028-05-14"],["Wing On Sdn. Berhad","250047","2025-05-15","2028-05-14"],["Al-Barakah Company","250048","2025-05-19","2028-05-18"],["Sparkle Therapy Centre","250049","2025-05-20","2028-05-19"],["Mufakat Sport Enterprise","250050","2025-05-20","2028-05-19"],["Al Cons Enterprise","250051","2025-05-23","2028-05-22"],["True Light Sdn Bhd","250052","2025-05-23","2028-05-22"],["Izz-Rizqin Catering","250053","2025-05-27","2028-05-26"],["Taz Restaurant & Catering","250054","2025-05-27","2028-05-26"],["Memori Bn Enterprise","250055","2025-05-27","2028-05-26"],["Intersys Trading Co.","250056","2025-05-28","2028-05-27"],["Gifts R Us Sdn Bhd","250057","2025-06-03","2028-06-02"],["Cemerlang Jaya Sdn Bhd","250058","2025-06-03","2028-06-02"],["AM Counselling","250059","2025-06-03","2028-06-02"],["Aewon Garment Sdn Bhd","250060","2025-06-05","2028-06-04"],["Myha Construction and Development Company","250061","2025-06-05","2028-06-04"],["Times Hotel Sdn Bhd","250062","2025-06-05","2028-06-04"],["Functional Engineering Sdn. Bhd.","250063","2025-06-10","2028-06-09"],["Reva Sdn Bhd","250064","2025-06-10","2028-06-09"],["Rise Sdn Bhd","250065","2025-06-10","2028-06-09"],["Tiga Creative Studio","250066","2025-06-16","2028-06-15"],["Afiat Living Enterprise (Craftedcreations.bn)","250067","2025-06-17","2028-06-16"],["EA Films Production","250068","2025-06-18","2028-06-17"],["Ultra Essence Enterprise","250069","2025-06-23","2028-06-22"],["KCOM Academy Sdn Bhd","250070","2025-06-24","2028-06-23"],["Asterix United (B) Sdn Bhd","250071","2025-06-24","2028-06-23"],["Esse Enterprise","250072","2025-06-26","2028-06-25"],["Lucy Wong & Associates","250073","2025-07-04","2028-07-03"],["BDO Chartered Accountants","250074","2025-07-04","2028-07-03"],["Pan-El Electrical & engineering Sdn Bhd","250075","2025-07-04","2028-07-03"],["Koality Enterprise","250076","2025-07-09","2028-07-08"],["HSE Engineering Sdn Bhd","250077","2025-07-10","2028-07-09"],["Kontraktor Abdul Aziz Abdullah dan Anak Anak","250078","2025-07-17","2028-07-16"],["Gloxinia Enterprise","250079","2025-07-17","2028-07-16"],["Armasy Contractor","250080","2025-07-18","2028-07-17"],["Homeselect Furniture Sdn Bhd","250081","2025-07-21","2028-07-20"],["Cinekota.Co","250082","2025-07-29","2028-07-28"],["Deloitte & Touche","250083","2025-07-17","2028-07-16"],["T.M.A Sdn Bhd","250084","2025-07-29","2028-07-28"],["PAR Corporation Sdn Bhd","250085","2025-07-31","2028-07-30"],["Stoneville Hotel Sdn Bhd","250086","2025-07-31","2028-07-30"],["Ecofirst Enterprise","250087","2025-08-05","2028-08-04"],["Filmethic Company","250088","2025-08-05","2028-08-04"],["Abrahams Davidson & Co.","250089","2025-08-08","2028-08-07"],["Fabrica Sdn Bhd","250090","2025-07-28","2028-07-27"],["Ahila Contractor","250091","2025-08-13","2028-08-12"],["Nuruzzaman International Sdn Bhd","250092","2025-08-13","2028-08-12"],["Haska Interior Sdn Bhd","250093","2025-08-18","2028-08-17"],["Mingjohra Enterprise","250094","2025-08-18","2028-08-17"],["SYB Construction","250095","2025-08-18","2028-08-17"],["Kommunihub Co.","250096","2025-08-21","2028-08-20"],["Syarikat Seri Yalam","250097","2025-08-21","2028-08-20"],["Gursim Enterprise","250098","2025-08-22","2028-08-21"],["M Abbas Enterprise","250099","2025-08-25","2028-08-24"],["IDMS Sdn Bhd","250100","2025-08-25","2028-08-24"],["Afeera Enterprise","250101","2025-08-25","2028-08-24"],["Mohammad Najib bin Haji Mohammad Ja'afri","250102","2025-08-26","2028-08-25"],["DOS Sdn Bhd","250103","2025-08-26","2028-08-25"],["Madeena Pastries Sdn Bhd","250104","2025-08-28","2028-08-27"],["Nor & Allan Enterprise","250105","2025-08-29","2028-08-28"],["Koleksi Yune","250106","2025-09-08","2028-09-07"],["Syarikat Fifi Azeema","250107","2025-09-08","2028-09-07"],["Electrotech Contractor","250108","2025-09-08","2028-09-07"],["Airetech Contractor","250109","2025-09-11","2028-09-10"],["CRK D'Nur Enterprise","250110","2025-09-11","2028-09-10"],["DKSH BRN Sdn Bhd","250111","2025-09-11","2028-09-10"],["Sharikat Shalim (B) Sdn Bhd","250112","2025-09-11","2028-09-10"],["Icklebooks Company","250113","2025-09-18","2028-09-17"],["Aidah-Z Engineering Services & Trading Company","250114","2025-09-18","2028-09-17"],["Alisi Engineering Sdn Bhd","250115","2025-09-18","2028-09-17"],["Sri Maharani Sdn Bhd","250116","2025-09-22","2028-09-21"],["Steel World Sdn Bhd","250117","2025-09-22","2028-09-21"],["Mangrove Paradise Resort","250118","2025-09-22","2028-09-21"],["Realmed Biotech Sdn Bhd","250119","2025-09-22","2028-09-21"],["Heritage Bakwa Company","250120","2025-09-29","2028-09-28"],["Awinco Sdn Bhd","250121","2025-09-29","2028-09-28"],["Teleshop Marketing","250122","2025-09-29","2028-09-28"],["Utamatech (B) Sdn Bhd","250123","2025-09-30","2028-09-29"],["Indah Cahaya Souvenir and Giftshop","250124","2025-09-30","2028-09-29"],["Capital Auto Trading & Services","250125","2025-09-30","2028-09-29"],["Hadi HR Company","250126","2025-10-01","2028-09-30"],["Zet Kitchen","250127","2025-10-01","2028-09-30"],["H.N.H.N.Z Enterprise","250128","2025-10-01","2028-09-30"],["RZS Al Ghafur Café and Catering Services","250129","2025-10-09","2028-10-08"],["De Coral Restaurant and Catering Services","250130","2025-10-09","2028-10-08"],["Seri Damai Restaurant & Catering Sdn Bhd","250131","2025-10-16","2028-10-15"],["Fiva Trading Company","250132","2025-10-16","2028-10-15"],["Syarikat Almag Maju Jaya","250133","2025-10-16","2028-10-15"],["Xena Contractor","250134","2025-10-16","2028-10-15"],["Rovina Jaya Enterprise","250135","2025-10-16","2028-10-15"],["ACPRO Enterprise","250136","2025-11-05","2028-11-04"],["Arza Sdn Bhd","250137","2025-11-05","2028-11-04"],["SIMCC Pte Ltd","250138","2025-11-11","2028-11-10"],["Chemiland Enterprises","250139","2025-11-11","2028-11-10"],["Spektra Engineering & Marketing","250140","2025-11-19","2028-11-18"],["Denneyana Kitchen","250141","2025-11-19","2028-11-18"],["Tauhid Jaya Sdn Bhd","250142","2025-11-19","2028-11-18"],["Intamas Corporation Sdn Bhd","250143","2025-12-01","2028-11-30"],["Hua Ho Deparment Store","250144","2025-11-21","2028-11-20"],["Fire Master Pro Enterprise","250145","2025-12-09","2028-12-08"],["AD Projects Enterprise","250146","2025-12-09","2028-12-08"],["Riverview Medical Clinic","250147","2025-12-11","2028-12-10"],["Micronet International College Sdn Bhd","250148","2025-12-12","2028-12-11"],["T.J. Setia Contractor & Trading Company","250149","2025-12-12","2028-12-11"],["Restoran Tandiran","250150","2025-12-17","2028-12-16"],["Triple Star Enterprise","260001","2026-01-05","2029-01-04"],["Evcroft Production","260002","2026-01-05","2029-01-04"],["Abzaar Tech Solution","260003","2026-01-14","2029-01-13"],["Syarikat Diana-Berudin","260004","2026-01-27","2029-01-26"],["Rumah Makan Lasung","260005","2026-01-27","2029-01-26"],["Gomove Enterprise","260006","2026-01-28","2029-01-27"],["Rosnah Yusof and Sons Entertainment","260007","2026-02-10","2029-02-09"],["Sapphira Cake House & Café","260008","2026-02-27","2029-02-26"],["Anika & Atika Sdn Bhd","260009","2026-02-27","2029-02-26"],["Tiga-D Lab Enterprise","260010","2026-02-27","2029-02-26"],["Syarikat Pengangkutan Daba Sdn Bhd","260011","2026-02-27","2029-02-26"],["Fer Digital Company","260012","2026-03-17","2029-03-16"],["Chang Ein Hong Watch Dealer","260013","2026-03-17","2029-03-16"],["Atika Arif Trading","260014","2026-03-17","2029-03-16"]];
function supKey(s){ return String(s || "").toLowerCase().replace(/&/g, " and ").replace(/\bsendirian berhad\b/g, "sdn bhd").replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim(); }
let SUP_MANUAL = [];   // suppliers typed in by an administrator: {n, c, f, t, by, at}
let SUP = [];
function supBuild(){
  const base = SUPPLIERS.map(([name, c, from, to])=>({name, cert:"YSHHB/SP/" + c, from, to, manual:false}));
  const man = SUP_MANUAL.map((m, mi)=>({name:m.n, cert:"YSHHB/SP/" + m.c, from:m.f, to:m.t, manual:true, mi}));
  SUP = base.concat(man).map((x, i)=>({...x, no:i + 1, key:supKey(x.name)}));
}
supBuild();
const SUP_EMBED_AS_AT = SUPPLIERS_AS_AT;
function setSuppliers(list, asAt){
  SUPPLIERS = list; if(asAt) SUPPLIERS_AS_AT = asAt;
  supBuild();
}
try{ const c = JSON.parse(localStorage.getItem("apt-suppliers") || "null"); if(c && Array.isArray(c.list) && c.list.length > 20 && c.asAt >= SUP_EMBED_AS_AT) setSuppliers(c.list, c.asAt); }catch(e){}
const supState = s=>{ const t = today(); return s.to < t ? "expired" : s.from > t ? "soon" : "valid"; };
const supExact = n=>{ const k = supKey(n); return k ? SUP.find(s=>s.key === k) : null; };
const supByCert = c=>{ c = String(c || "").trim().toLowerCase(); return c ? SUP.find(s=>s.cert.toLowerCase() === c) : null; };
function supSearch(q, limit){
  q = String(q || "").trim(); const k = supKey(q); if(!k) return [];
  const certQ = /^(yshhb\/?sp\/?)?\d{3,}$/i.test(q) ? q.replace(/\D/g, "") : null, toks = k.split(" "), out = [];
  for(const s of SUP){
    let sc = 0;
    if(certQ){ if(s.cert.endsWith(certQ)) sc = 100; else if(s.cert.includes(certQ)) sc = 90; }
    else if(s.key === k) sc = 120;
    else if(s.key.startsWith(k)) sc = 100;
    else { const w = s.key.split(" "); if(toks.every(t=>w.some(x=>x.startsWith(t)))) sc = 80; else if(s.key.includes(k)) sc = 60; else if(toks.every(t=>s.key.includes(t))) sc = 50; }
    if(sc) out.push([sc, s]);
  }
  out.sort((a, b)=>b[0] - a[0] || a[1].name.localeCompare(b[1].name));
  return (limit ? out.slice(0, limit) : out).map(x=>x[1]);
}
const SUP_SEL = 'input[name="supplier"], #steps [data-f="chosen"], #steps [data-f="awardTo"], #steps [data-f="vendor"], #steps .lwrap[data-f="rejectTo"] [data-l="name"], #steps .lwrap[data-f="awardList"] [data-l="name"], #steps .lwrap[data-f="chosen"] [data-l="name"]';
const supCertInp = ()=>document.querySelector('#steps input[name="supplierCert"]'), supNameInp = ()=>document.querySelector('#steps input[name="supplier"]');
/* note under the certificate box */
function supHint(){
  const nm = supNameInp(), ct = supCertInp(); if(!nm || !ct) return;
  let h = ct.parentNode.querySelector(".sup-hint"); if(!h){ h = document.createElement("small"); h.className = "sup-hint"; ct.parentNode.appendChild(h); }
  const name = nm.value.trim(), cert = ct.value.trim(), byName = name ? supExact(name) : null, byCert = cert && cert !== CERT_PREFIX ? supByCert(cert) : null;
  let msg = "", cls = "mute";
  if(byCert){
    const st = supState(byCert);
    if(name && byName && byName !== byCert){ msg = `Nama ini berdaftar dengan No. Sijil ${byName.cert}.`; cls = "bad"; }
    else if(name && !byName){ msg = `No. Sijil ini milik ${byCert.name}.`; cls = "bad"; }
    else if(st === "expired"){ msg = `Sijil tamat tempoh pada ${dmy(byCert.to)}.`; cls = "bad"; }
    else if(st === "soon"){ msg = `Sijil sah mulai ${dmy(byCert.from)}.`; cls = "bad"; }
    else { msg = `Berdaftar. Sijil sah sehingga ${dmy(byCert.to)}.`; cls = "ok"; }
  } else if(name && !byName && !(supInp === nm && !supBox.hidden)){ msg = `Tiada dalam senarai pembekal berdaftar (senarai sehingga ${dmy(SUPPLIERS_AS_AT)}).`; }
  h.textContent = msg; h.className = "sup-hint " + cls; h.hidden = !msg;
}
/* company name <-> certificate number */
function supSync(src){
  const nm = supNameInp(), ct = supCertInp(); if(!nm || !ct) return;
  if(src === "name"){ const s = supExact(nm.value); if(s && document.activeElement !== ct && ct.value.trim() !== s.cert){ ct.value = s.cert; ct.dispatchEvent(new Event("input", {bubbles:true})); } }
  else { const s = supByCert(ct.value); if(s && !nm.value.trim()){ nm.value = s.name; nm.dispatchEvent(new Event("input", {bubbles:true})); } }
  supHint();
}
function supPick(s, inp){
  if(!s || !inp) return;
  inp.value = s.name; inp.dispatchEvent(new Event("input", {bubbles:true})); inp.dispatchEvent(new Event("change", {bubbles:true}));
  if(inp.name === "supplier"){ const ct = supCertInp(); if(ct){ ct.value = s.cert; ct.dispatchEvent(new Event("input", {bubbles:true})); } }
  supClose(); supHint();
}
/* suggestions while typing */
const supBox = document.createElement("div"); supBox.className = "sup-box"; supBox.hidden = true; supBox.setAttribute("role", "listbox"); $("#dlg").appendChild(supBox);
let supInp = null, supRes = [], supAct = -1;
function supClose(){ supBox.hidden = true; supInp = null; supAct = -1; }
function supMark(){ supBox.querySelectorAll(".sup-opt").forEach((o, i)=>o.classList.toggle("on", i === supAct)); const a = supBox.querySelector(".sup-opt.on"); if(a) a.scrollIntoView({block:"nearest"}); }
function supOpenBox(inp){
  const q = inp.value.trim(); if(!q){ supClose(); return; }
  supInp = inp; supRes = supSearch(q, 8); supAct = -1;
  if(supRes.length === 1 && supRes[0].key === supKey(q)){ supClose(); return; }
  supBox.innerHTML = (supRes.length ? supRes.map((s, i)=>`<div class="sup-opt" role="option" data-i="${i}"><span class="n">${esc(s.name)}</span><span class="c">${esc(s.cert)}${supState(s) === "expired" ? ' <em class="bad">Tamat tempoh</em>' : ""}</span></div>` ).join("") : `<div class="sup-none">Tiada padanan dalam senarai pembekal</div>`) + `<button type="button" class="sup-all" data-sup-all>Lihat senarai penuh\u2026</button>`;
  const r = inp.getBoundingClientRect(), W = Math.min(Math.max(r.width, 360), innerWidth - 16), below = innerHeight - r.bottom;
  supBox.style.left = Math.max(8, Math.min(r.left, innerWidth - W - 8)) + "px"; supBox.style.width = W + "px";
  if(below > 240 || below > r.top){ supBox.style.top = (r.bottom + 4) + "px"; supBox.style.bottom = "auto"; supBox.style.maxHeight = Math.max(140, Math.min(320, below - 14)) + "px"; }
  else { supBox.style.bottom = (innerHeight - r.top + 4) + "px"; supBox.style.top = "auto"; supBox.style.maxHeight = Math.max(140, Math.min(320, r.top - 14)) + "px"; }
  supBox.hidden = false;
}
supBox.addEventListener("mousedown", e=>e.preventDefault());
supBox.addEventListener("click", e=>{
  const o = e.target.closest(".sup-opt"); if(o){ supPick(supRes[+o.dataset.i], supInp); return; }
  if(e.target.closest("[data-sup-all]")){ const i = supInp; supClose(); supList("pick", i); }
});
document.addEventListener("input", e=>{
  const t = e.target; if(!t.matches) return;
  if(t.matches(SUP_SEL) && e.isTrusted) supOpenBox(t);
  if(t.name === "supplier") supSync("name"); else if(t.name === "supplierCert") supSync("cert");
});
document.addEventListener("focusin", e=>{ const t = e.target; if(t.matches && t.matches(SUP_SEL) && t.value.trim() && t.closest("#dlg")) supOpenBox(t); });
document.addEventListener("focusout", ()=>setTimeout(()=>{ if(supInp && document.activeElement !== supInp) supClose(); supHint(); }, 150));
document.addEventListener("keydown", e=>{
  if(supBox.hidden || !supInp || e.target !== supInp) return;
  if(e.key === "ArrowDown"){ e.preventDefault(); supAct = Math.min(supRes.length - 1, supAct + 1); supMark(); }
  else if(e.key === "ArrowUp"){ e.preventDefault(); supAct = Math.max(0, supAct - 1); supMark(); }
  else if(e.key === "Enter" && supAct >= 0){ e.preventDefault(); supPick(supRes[supAct], supInp); }
  else if(e.key === "Tab" || e.key === "Escape") supClose();
});
$("#dlg").addEventListener("scroll", supClose, true);
/* the full list */
let supMode = "view", supTarget = null;
function supList(mode, inp){
  supMode = mode; supTarget = inp || null; $("#supUpRow").hidden = !isAdmin;
  $("#supSub").textContent = `Senarai sehingga ${dmy(SUPPLIERS_AS_AT)}. ${SUP.length} pembekal${SUP_MANUAL.length ? ` (termasuk ${SUP_MANUAL.length} ditambah manual)` : ""}.`;
  $("#supMode").textContent = mode === "pick" ? "Tekan satu baris untuk memilih syarikat itu." : "Tekan Salin untuk menyalin no. sijil.";
  const pre = mode === "pick" && inp ? inp.value.trim() : ""; $("#supQ").value = pre && !supExact(pre) && supSearch(pre).length ? pre : ""; $("#supF").value = "";
  supRows(); $("#supDlg").showModal(); $("#supQ").focus();
}
function supRows(){
  const q = $("#supQ").value.trim(), f = $("#supF").value;
  let list = q ? supSearch(q) : SUP.slice();
  if(f === "manual") list = list.filter(s=>s.manual); else if(f) list = list.filter(s=>(supState(s) === "expired") === (f === "expired"));
  const toks = supKey(q).split(" ").filter(t=>t && !["amp","lt","gt","quot","39"].includes(t)), re = toks.length && !/^\d/.test(q) ? new RegExp("(" + toks.map(t=>t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "gi") : null;
  const hl = t=>re ? esc(t).replace(re, "<mark>$1</mark>") : esc(t);
  const shown = list.slice(0, 120);
  $("#supRows").innerHTML = shown.map(s=>{ const st = supState(s); return `<tr data-no="${s.no}"><td>${s.no}</td><td class="nm">${hl(s.name)}${s.manual ? ' <span class="sup-man">Manual</span>' : ""}</td><td class="ct">${esc(s.cert)}</td><td>${dmy(s.from)}</td><td>${dmy(s.to)}</td><td><span class="sup-st ${st === "valid" ? "ok" : "bad"}">${st === "valid" ? "Sah" : st === "expired" ? "Tamat tempoh" : "Belum sah"}</span></td><td class="act"><button type="button" class="mini" data-act="${supMode}">${supMode === "pick" ? "Pilih" : "Salin"}</button>${s.manual && isAdmin ? ' <button type="button" class="mini" data-sedit>Sunting</button>' : ""}</td></tr>`; }).join("") || `<tr><td colspan="7" class="sup-empty">Tiada padanan</td></tr>`;
  $("#supCount").textContent = `${list.length} pembekal`;
  $("#supMore").textContent = list.length > shown.length ? `Menunjukkan ${shown.length} daripada ${list.length}. Taip untuk menapis.` : "";
}
(function(){
  let t = null; $("#supQ").addEventListener("input", ()=>{ clearTimeout(t); t = setTimeout(supRows, 60); }); $("#supF").addEventListener("change", supRows);
  $("#supClose").onclick = ()=>$("#supDlg").close();
  $("#supQ").addEventListener("keydown", e=>{ if(e.key === "Enter"){ const r = $("#supRows tr[data-no]"); if(r) r.querySelector("[data-act]").click(); } });
  $("#supRows").addEventListener("click", e=>{
    const tr = e.target.closest("tr[data-no]"); if(!tr) return; const s = SUP[+tr.dataset.no - 1];
    if(e.target.closest("[data-sedit]")){ supOpenAdd(s.mi); return; }
    if(supMode === "pick"){ $("#supDlg").close(); supPick(s, supTarget); }
    else if(e.target.closest("[data-act]")){ try{ navigator.clipboard.writeText(s.cert); }catch(x){} toast("No. sijil disalin"); }
  });
  $("#navSup").onclick = ()=>supList("view");
  document.addEventListener("click", e=>{ const b = e.target.closest("[data-sup-link]"); if(!b) return; supList("pick", b.parentNode.querySelector("input")); });
  // "choose from the list" link under the company boxes, and the note under the certificate box
  function init(){
    document.querySelectorAll('#steps input[name="supplier"], #steps [data-f="chosen"], #steps [data-f="awardTo"], #steps [data-f="vendor"]').forEach(i=>{
      const l = i.parentNode; if(l && l.tagName === "LABEL" && !l.querySelector("[data-sup-link]")){ const b = document.createElement("button"); b.type = "button"; b.className = "sup-link"; b.setAttribute("data-sup-link", ""); b.textContent = "Pilih daripada senarai"; l.appendChild(b); }
    });
    supHint();
  }
  let m = null; new MutationObserver(()=>{ clearTimeout(m); m = setTimeout(init, 30); }).observe($("#steps"), {childList:true, subtree:true});
})();
/* ---------- Upload a newer supplier list (PDF) ---------- */
const SUP_MONTH = {jan:1, feb:2, mar:3, mac:3, apr:4, may:5, mei:5, jun:6, jul:7, aug:8, ogo:8, sep:9, oct:10, okt:10, nov:11, dec:12, dis:12};
function supIso(d, mon, y){ const m = SUP_MONTH[String(mon).slice(0, 3).toLowerCase()]; return m ? y + "-" + String(m).padStart(2, "0") + "-" + String(d).padStart(2, "0") : null; }
/* pages: for each page a list of text pieces {s, x, y, w} (y grows upwards, like inside a PDF) */
function supParsePages(pages){
  const list = [], skipped = [];
  for(const raw of pages){
    const its = raw.map(i=>({s: String(i.s || "").trim(), x: i.x, y: i.y, w: i.w || 0, lead: /^\s/.test(String(i.s || "")), trail: /\s$/.test(String(i.s || ""))})).filter(i=>i.s);
    const anchors = its.filter(i=>/YSHHB\s*\/\s*SP\s*\/\s*\d{4,}/i.test(i.s)).sort((a, b)=>b.y - a.y);
    if(!anchors.length) continue;
    const certX = anchors.map(a=>a.x).sort((a, b)=>a - b)[Math.floor(anchors.length / 2)];
    const top = anchors[0].y + 7, bottom = anchors[anchors.length - 1].y - 9;
    const rows = anchors.map(a=>({a, left: [], right: []}));
    for(const it of its){
      if(it.y > top || it.y < bottom || anchors.includes(it)) continue;
      let best = 0, bd = 1e9; rows.forEach((r, i)=>{ const d = Math.abs(r.a.y - it.y); if(d < bd){ bd = d; best = i; } });
      (it.x >= certX - 3 ? rows[best].right : rows[best].left).push(it);
    }
    const lefts = rows.flatMap(r=>r.left).filter(i=>!/^\d+$/.test(i.s)), nameX = lefts.length ? Math.min(...lefts.map(i=>i.x)) : 0;
    const join = arr=>{ arr.sort((p, q)=>Math.abs(p.y - q.y) > 2 ? q.y - p.y : p.x - q.x); let t = "", prev = null; for(const i of arr){ if(prev && Math.abs(prev.y - i.y) <= 2 && prev.w && !prev.trail && !i.lead && i.x - (prev.x + prev.w) < 1.2) t += i.s; else t += (t ? " " : "") + i.s; prev = i; } return t.replace(/\s+/g, " ").trim(); };
    for(const r of rows){
      const cert = (r.a.s.match(/(\d{4,})\s*$/) || r.a.s.match(/(\d{4,})/) || [])[1];
      const name = join(r.left.filter(i=>!(/^\d+$/.test(i.s) && i.x < nameX - 2)));
      const dts = [...join(r.right.concat([])).matchAll(/(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/g)].map(m=>supIso(m[1], m[2], m[3]));
      if(cert && name && dts.length >= 2 && dts[0] && dts[1]) list.push([name, cert, dts[0], dts[1]]);
      else skipped.push(name || r.a.s);
    }
  }
  return {list, skipped};
}
/* the "list as at" date from the file name, for example 16-03-26 or 16.03.2026 */
function supAsAtFromName(n){
  const m = String(n || "").match(/(\d{1,2})[-_. ](\d{1,2})[-_. ](\d{2}|\d{4})(?!\d)/); if(!m) return "";
  let y = +m[3]; if(y < 100) y += 2000; const mo = +m[2], d = +m[1]; if(mo < 1 || mo > 12 || d < 1 || d > 31) return "";
  return y + "-" + String(mo).padStart(2, "0") + "-" + String(d).padStart(2, "0");
}

let supNew = null;
function supCloseUp(){ $("#supUpDlg").close(); $("#supFile").value = ""; supNew = null; }
function supDiff(list){
  const old = new Map(SUPPLIERS.map(r=>[r[1], r])), nw = new Map(list.map(r=>[r[1], r]));
  const added = list.filter(r=>!old.has(r[1])), removed = SUPPLIERS.filter(r=>!nw.has(r[1])), changed = list.filter(r=>{ const o = old.get(r[1]); return o && (supKey(o[0]) !== supKey(r[0]) || o[2] !== r[2] || o[3] !== r[3]); });
  return {added, removed, changed};
}
async function supReadFile(file){
  if(!file) return;
  if(!isAdmin){ toast("Hanya pentadbir boleh memuat naik senarai pembekal."); return; }
  if(!/\.pdf$/i.test(file.name) && file.type !== "application/pdf"){ toast("Fail mesti dalam format PDF."); return; }
  toast("Membaca fail PDF…");
  let res;
  try{
    const lib = await pdfLib(), doc = await lib.getDocument({isEvalSupported: false, data: new Uint8Array(await file.arrayBuffer())}).promise, pages = [];
    for(let n = 1; n <= doc.numPages; n++){ const tc = await (await doc.getPage(n)).getTextContent(); pages.push(tc.items.map(i=>({s: i.str, x: i.transform[4], y: i.transform[5], w: i.width}))); }
    res = supParsePages(pages);
  }catch(e){ res = {list: [], skipped: []}; }
  const d = supDiff(res.list); supNew = {list: res.list, skipped: res.skipped, file: file.name};
  $("#supUpName").textContent = "Fail: " + file.name;
  const card = (l, n, cls)=>`<div class="hj-card ${cls || ""}"><small>${l}</small><b>${n}</b></div>`;
  $("#supDiff").innerHTML = card("Pembekal dijumpai", res.list.length, "new") + card("Pembekal baharu", d.added.length) + card("Dikeluarkan daripada senarai", d.removed.length) + card("Maklumat berubah", d.changed.length);
  const ul = arr=>arr.slice(0, 40).map(r=>`<li>${esc(r[0])}</li>`).join("") + (arr.length > 40 ? `<li>…</li>` : "");
  $("#supLists").className = "sup-lists";
  $("#supLists").innerHTML = (d.added.length ? `<details><summary>Pembekal baharu</summary><ul>${ul(d.added)}</ul></details>` : "") + (d.removed.length ? `<details><summary>Dikeluarkan daripada senarai</summary><ul>${ul(d.removed)}</ul></details>` : "");
  $("#supAsAt").value = supAsAtFromName(file.name) || today();
  const w = [], bad = res.list.length < 20;
  if(bad) w.push("Tidak dapat membaca jadual pembekal daripada fail ini. Pastikan ia senarai pembekal YSHHB dalam format PDF.");
  else if(res.list.length < SUPPLIERS.length * 0.8) w.push(`Hanya ${res.list.length} pembekal dibaca, jauh lebih sedikit daripada senarai semasa (${SUPPLIERS.length}). Semak fail anda.`);
  if(!bad && res.skipped.length) w.push(`${res.skipped.length} baris tidak dapat dibaca: ${res.skipped.slice(0, 3).join(", ")}${res.skipped.length > 3 ? "…" : ""}`);
  $("#supUpWarn").hidden = !w.length; $("#supUpWarn").textContent = w.join(" ");
  $("#supUpApply").disabled = bad;
  $("#supUpDlg").showModal();
}
async function supApply(){
  if(!supNew || !isAdmin) return;
  const list = supNew.list, asAt = $("#supAsAt").value || today(), by = (typeof me !== "undefined" && me && (me.name || me.id)) || "";
  setSuppliers(list, asAt);
  { const had = SUP_MANUAL.length; SUP_MANUAL = SUP_MANUAL.filter(m=>!list.some(r=>String(r[1]) === m.c)); if(SUP_MANUAL.length !== had){ supBuild(); try{ await supManStore(); }catch(e){} } }
  try{ localStorage.setItem("apt-suppliers", JSON.stringify({list, asAt, by, at: Date.now()})); }catch(e){}
  if(typeof db !== "undefined" && db && typeof col !== "undefined" && col){
    try{ await db.collection("settings").doc("suppliers").set({list: list.map(r=>({n: r[0], c: r[1], f: r[2], t: r[3]})), asAt, by, updated: Date.now()}); }
    catch(e){ toast("Tidak dapat menyimpan ke storan kongsi. Cuba lagi."); return; }
  }
  try{ audit("Supplier list updated", "", `${list.length} pembekal, setakat ${dmy(asAt)}`); }catch(e){}
  supCloseUp();
  $("#supSub").textContent = `Senarai sehingga ${dmy(SUPPLIERS_AS_AT)}. ${SUP.length} pembekal${SUP_MANUAL.length ? ` (termasuk ${SUP_MANUAL.length} ditambah manual)` : ""}.`; supRows(); supHint();
  toast(`Senarai pembekal dikemas kini: ${list.length} pembekal`);
}
window.applyRemoteSuppliers = v=>{
  if(!v || !Array.isArray(v.list) || v.list.length < 20 || !v.asAt || v.asAt < SUP_EMBED_AS_AT) return;
  const list = v.list.map(r=>[String(r.n || ""), String(r.c || ""), String(r.f || ""), String(r.t || "")]).filter(r=>r[0] && r[1]);
  if(!list.length) return;
  setSuppliers(list, v.asAt);
  try{ localStorage.setItem("apt-suppliers", JSON.stringify({list, asAt: v.asAt, by: v.by || "", at: v.updated || Date.now()})); }catch(e){}
  try{ if($("#supDlg").open){ $("#supSub").textContent = `Senarai sehingga ${dmy(SUPPLIERS_AS_AT)}. ${SUP.length} pembekal${SUP_MANUAL.length ? ` (termasuk ${SUP_MANUAL.length} ditambah manual)` : ""}.`; supRows(); } supHint(); }catch(e){}
};
$("#supUp").onclick = ()=>$("#supFile").click();
$("#supFile").onchange = e=>supReadFile(e.target.files && e.target.files[0]);
$("#supUpClose").onclick = supCloseUp; $("#supUpCancel").onclick = supCloseUp;
$("#supUpApply").onclick = supApply;
/* ---------- Add a supplier by hand (beside the PDF upload) ---------- */
const SUP_MAN_LS = "apt-suppliers-manual", supSubTxt = ()=>`Senarai sehingga ${dmy(SUPPLIERS_AS_AT)}. ${SUP.length} pembekal${SUP_MANUAL.length ? ` (termasuk ${SUP_MANUAL.length} ditambah manual)` : ""}.`;
const supManClean = r=>{ const n = String((r && r.n) || "").replace(/\s+/g, " ").trim().slice(0, 200), c = String((r && r.c) || "").replace(/\D/g, "").slice(0, 12), f = String((r && r.f) || ""), t = String((r && r.t) || ""), iso = /^\d{4}-\d{2}-\d{2}$/; return n && c.length >= 3 && iso.test(f) && iso.test(t) ? {n, c, f, t, by: String((r && r.by) || "").slice(0, 120), at: Number(r && r.at) || 0} : null; };
function supManSet(arr){ SUP_MANUAL = (arr || []).map(supManClean).filter(Boolean); supBuild(); }
try{ const m = JSON.parse(localStorage.getItem(SUP_MAN_LS) || "[]"); if(Array.isArray(m)) supManSet(m); }catch(e){}
async function supManStore(){
  try{ localStorage.setItem(SUP_MAN_LS, JSON.stringify(SUP_MANUAL)); }catch(e){}
  if(typeof db !== "undefined" && db && typeof col !== "undefined" && col) await db.collection("settings").doc("suppliersManual").set({list: SUP_MANUAL, updated: Date.now()});
}
window.applyManualSuppliers = v=>{
  if(!v || !Array.isArray(v.list)) return; supManSet(v.list);
  try{ localStorage.setItem(SUP_MAN_LS, JSON.stringify(SUP_MANUAL)); }catch(e){}
  try{ if($("#supDlg").open){ $("#supSub").textContent = supSubTxt(); supRows(); } supHint(); }catch(e){}
};
let supEditMi = -1, supDelArmed = false;
function supAddWarn(){
  const name = $("#supAName").value.replace(/\s+/g, " ").trim(), c = $("#supACert").value.replace(/\D/g, "");
  const same = x=>!(x.manual && x.mi === supEditMi); let msg = "";
  if(c.length >= 3){ const hit = SUP.find(x=>x.cert === "YSHHB/SP/" + c && same(x)); if(hit) msg = `No. Sijil YSHHB/SP/${c} sudah ada dalam senarai (${hit.name}).`; }
  if(!msg && name){ const k = supKey(name), hit = SUP.find(x=>x.key === k && same(x)); if(hit) msg = `Nama ini sudah ada dalam senarai dengan No. Sijil ${hit.cert}.`; }
  const w = $("#supAWarn"); w.hidden = !msg; w.textContent = msg; return msg;
}
function supOpenAdd(mi){
  supEditMi = typeof mi === "number" ? mi : -1; supDelArmed = false;
  const m = supEditMi >= 0 ? SUP_MANUAL[supEditMi] : null, t0 = today(), y3 = String(+t0.slice(0, 4) + 3) + t0.slice(4);
  $("#supAddTitle").textContent = m ? "Sunting pembekal" : "Tambah pembekal";
  $("#supAName").value = m ? m.n : ""; $("#supACert").value = m ? m.c : ""; $("#supAFrom").value = m ? m.f : t0; $("#supATo").value = m ? m.t : y3;
  $("#supADel").hidden = !m; $("#supADel").textContent = "Buang";
  supAddWarn(); $("#supAddDlg").showModal(); setTimeout(()=>$("#supAName").focus(), 50);
}
async function supAddSave(){
  if(!isAdmin){ toast("Hanya pentadbir boleh menambah pembekal."); return; }
  const n = $("#supAName").value.replace(/\s+/g, " ").trim().slice(0, 200), c = $("#supACert").value.replace(/\D/g, "").slice(0, 12), f = $("#supAFrom").value, t = $("#supATo").value, iso = /^\d{4}-\d{2}-\d{2}$/;
  if(!n){ toast("Sila isi nama syarikat."); $("#supAName").focus(); return; }
  if(c.length < 3){ toast("No. sijil mesti nombor (sekurang-kurangnya 3 digit)."); $("#supACert").focus(); return; }
  if(!iso.test(f) || !iso.test(t)){ toast("Tarikh sah dari dan hingga diperlukan."); return; }
  if(t < f){ toast("Tarikh hingga mesti selepas tarikh sah dari."); return; }
  const w = supAddWarn(); if(w){ toast(w); return; }
  const prev = SUP_MANUAL.slice(), editing = supEditMi >= 0, rec = {n, c, f, t, by: (typeof me !== "undefined" && me && (me.name || me.id)) || "", at: Date.now()};
  if(editing) SUP_MANUAL[supEditMi] = rec; else SUP_MANUAL.push(rec);
  supBuild();
  try{ await supManStore(); }catch(e){ SUP_MANUAL = prev; supBuild(); toast("Tidak dapat menyimpan pembekal. Cuba lagi."); return; }
  try{ audit(editing ? "Supplier edited manually" : "Supplier added manually", n, "YSHHB/SP/" + c); }catch(e){}
  $("#supAddDlg").close(); toast(editing ? "Pembekal dikemas kini." : "Pembekal ditambah.");
  $("#supSub").textContent = supSubTxt(); $("#supQ").value = n; $("#supF").value = ""; supRows(); supHint();
}
async function supAddDel(){
  if(!isAdmin || supEditMi < 0) return;
  if(!supDelArmed){ supDelArmed = true; $("#supADel").textContent = "Tekan sekali lagi untuk membuang"; return; }
  const prev = SUP_MANUAL.slice(), r = SUP_MANUAL[supEditMi]; SUP_MANUAL.splice(supEditMi, 1); supBuild();
  try{ await supManStore(); }catch(e){ SUP_MANUAL = prev; supBuild(); toast("Tidak dapat membuang pembekal. Cuba lagi."); return; }
  try{ audit("Supplier removed manually", r.n, "YSHHB/SP/" + r.c); }catch(e){}
  $("#supAddDlg").close(); toast("Pembekal dibuang."); $("#supSub").textContent = supSubTxt(); supRows(); supHint();
}
$("#supAdd").onclick = ()=>supOpenAdd();
$("#supAddClose").onclick = ()=>$("#supAddDlg").close();
$("#supASave").onclick = supAddSave; $("#supADel").onclick = supAddDel;
$("#supAName").addEventListener("input", supAddWarn);
$("#supACert").addEventListener("input", e=>{ e.target.value = e.target.value.replace(/\D/g, ""); supAddWarn(); });
try{ Object.assign(AUDIT_MS, {"Supplier added manually":"Menambah pembekal secara manual", "Supplier edited manually":"Mengubah pembekal manual", "Supplier removed manually":"Membuang pembekal manual"}); }catch(e){}

/* ---------- Budget report (print / PDF) ---------- */
FORMS.budget = {title:"Laporan Anggaran", page:"A4 landscape", pdf:{format:"a4", orientation:"landscape"}};
let brOpt = null;
/* head: "all", one index, or a list of indexes (several expenditure heads can be chosen) */
function brIdx(o, heads){
  const h = o.head;
  if(h === "all" || h == null) return heads.map((b, i)=>i);
  const a = (Array.isArray(h) ? h : [h]).map(Number).filter(i=>Number.isInteger(i) && heads[i]);
  return a.length ? a.sort((x, y)=>x - y) : heads.map((b, i)=>i);
}
const brAll = (o, heads)=>o.head === "all" || o.head == null || brIdx(o, heads).length === heads.length;
function brData(o){
  const heads = headsFor(o.y, o.c), by = String(o.by || "").toLowerCase(), live = items.filter(it=>isLive(it) && yearOf(it) === o.y && catOf(it) === o.c && (!by || (by === "_none" ? !it.createdBy : String(it.createdBy || "").toLowerCase() === by)));
  const key = it=>(it.stages?.s601?.date || "") + "|" + String(it.created || 0).padStart(14, "0");
  const sort = a=>a.slice().sort((x, y)=>key(x) < key(y) ? -1 : key(x) > key(y) ? 1 : 0);
  const sel = brIdx(o, heads).map(i=>heads[i]), isAll = brAll(o, heads);
  const groups = sel.map(b=>{ const list = sort(live.filter(it=>it.budgetHead === b.t || headShare(it, b.t) > 0)); return {b, list, amt: Number(b.amt) || 0, used: list.reduce((a, it)=>a + headShare(it, b.t), 0)}; });
  const other = isAll ? sort(live.filter(it=>!heads.some(b=>b.t === it.budgetHead))) : [];
  return {groups, other, amt: groups.reduce((a, g)=>a + g.amt, 0), used: groups.reduce((a, g)=>a + g.used, 0), count: groups.reduce((a, g)=>a + g.list.length, 0)};
}
function brRow(it, n, detail, head){
  const s601 = it.stages?.s601 || {}, vo = voOf(it), mainHere = !head || it.budgetHead === head;
  const keep = l=>l.desc || l.qty || l.unitPrice || l.total;
  const lines = mainHere ? (it.lines || []).filter(keep) : [];
  const ln = l=>{ const q = String(l.qty == null ? "" : l.qty).trim(), tot = lineTotal(l);
    return `<li>${esc(l.desc || "-")}${l.use ? ` <i>(${esc(l.use)})</i>` : ""} <span class="q">${q ? esc(q) + (l.unitPrice ? " × " + money(l.unitPrice) : "") : ""}${tot ? (q ? " = " : "") + "<b>" + money(tot) + "</b>" : ""}</span></li>`; };
  const ul = arr=>`<ul class="br-it">${arr.slice(0, 12).map(ln).join("")}${arr.length > 12 ? `<li>+${arr.length - 12} item lain</li>` : ""}</ul>`;
  let list = detail && lines.length ? ul(lines) : "";
  (vo ? vo.list : []).filter(x=>!head || x.head === head).forEach(x=>{ const vl = (x.v.lines || []).filter(keep); list += `<div class="br-vo">${esc(x.kind.title)}</div>` + (detail && vl.length ? ul(vl) : ""); });
  const si = stageIndex(it), st = si === STAGES.length ? "Selesai" : "Kini di " + STAGES[si].code;
  const who = esc(it.createdBy || "-");
  const d1 = s601.date, d2 = it.stages?.indent?.date;
  const span = d1 ? (d2 ? `${dmy(d1)}<br>&rarr; ${dmy(d2)}<br><b>${daysBetween(d1, d2)} hari</b>` : `${dmy(d1)}<br>&rarr; <i>belum ada Indent</i><br><b>${daysBetween(d1, today())} hari</b> <i>(sehingga hari ini)</i>`) : "";
  const amount = head ? headShare(it, head) : bestAmount(it);
  return `<tr><td class="n">${n}</td><td>${s601.date ? dmy(s601.date) : ""}</td><td><b>${esc(it.title || "Tanpa tajuk")}</b>${pidOf(it) ? `<div class="br-pid">${esc(pidOf(it))}</div>` : ""}${list}</td><td>${who}</td><td>${esc(supplierVal(it))}</td><td>${esc(METHOD_LABEL[it.method] || it.method || "")}</td><td>${esc(st)}</td><td class="br-span">${span}</td><td class="amt">${money(amount)}</td></tr>`;
}
function buildBudgetPages(o){
  const D = brData(o), heads = headsFor(o.y, o.c), idx = brIdx(o, heads), single = idx.length === 1 && !brAll(o, heads), head = single ? heads[idx[0]] : null;
  const rows = [];
  const grpRow = (title, amt, used, count)=>({kind: "grp", html: `<tr class="br-grp"><td colspan="9">${esc(title)}${amt != null ? ` &nbsp;|&nbsp; Anggaran ${money(amt)} &nbsp;|&nbsp; Perbelanjaan ${money(used)}${o.by ? "" : ` &nbsp;|&nbsp; Baki ${money(amt - used)}`}` : ""} &nbsp;|&nbsp; ${count} pembelian</td></tr>`});
  let n = 0;
  D.groups.forEach(g=>{
    if(!single) rows.push(grpRow(g.b.t, g.amt, g.used, g.list.length));
    if(!g.list.length) rows.push({kind: "row", html: `<tr class="br-none"><td colspan="9">Tiada pembelian untuk tajuk ini.</td></tr>`});
    g.list.forEach(it=>rows.push({kind: "row", html: brRow(it, ++n, o.detail, g.b.t)}));
    if(!single && g.list.length) rows.push({kind: "sub", html: `<tr class="br-sub"><td colspan="8" style="text-align:right">Jumlah kecil</td><td class="amt">${money(g.used)}</td></tr>`});
  });
  if(D.other.length){
    const tot = D.other.reduce((a, it)=>a + bestAmount(it), 0);
    rows.push(grpRow("Tiada tajuk perbelanjaan dipilih", null, 0, D.other.length));
    D.other.forEach(it=>rows.push({kind: "row", html: brRow(it, ++n, o.detail)}));
    rows.push({kind: "sub", html: `<tr class="br-sub"><td colspan="8" style="text-align:right">Jumlah kecil</td><td class="amt">${money(tot)}</td></tr>`});
  }
  const grand = D.used + D.other.reduce((a, it)=>a + bestAmount(it), 0);
  rows.push({kind: "tot", html: `<tr class="br-tot"><td colspan="8" style="text-align:right">Jumlah perbelanjaan</td><td class="amt">${money(grand)}</td></tr>`});
  const label = `Tahun ${o.y} · ${CAT_LABEL[o.c]}`, sub = single ? head.t : brAll(o, heads) ? "Semua tajuk perbelanjaan" : idx.map(i=>heads[i].t).join(" · ");
  const left = D.amt - D.used, pct = D.amt ? Math.round(D.used / D.amt * 1000) / 10 : 0;
  const by = (typeof me !== "undefined" && me && me.name) || "";
  const stamp = dmy(today()) + " " + String(new Date().getHours()).padStart(2, "0") + ":" + String(new Date().getMinutes()).padStart(2, "0");
  const firstHead = `<div class="rep-head"><img src="${IMG_CREST}" alt=""><div><p>YAYASAN SULTAN HAJI HASSANAL BOLKIAH</p><h2>LAPORAN ANGGARAN PERBELANJAAN</h2></div><div class="br-meta"><b>${esc(label)}</b><br>${esc(sub)}</div></div>
    <table class="br-sum"><tr><th>Tahun</th><td>${esc(o.y)}</td><th>Jenis pembelian</th><td>${esc(CAT_LABEL[o.c])}</td><th>Tajuk Perbelanjaan</th><td>${esc(sub)}</td></tr>
    <tr><th>Anggaran</th><td>${money(D.amt)}</td><th>Perbelanjaan</th><td>${money(D.used)}</td><th>Baki</th><td>${o.by ? "Tidak berkenaan (ditapis mengikut pembuat)" : (left < 0 ? "Melebihi " + money(-left) : money(left)) + ` (${pct}% digunakan)`}</td></tr>${o.by ? `<tr><th>Pembuat</th><td colspan="5">${esc(o.by === "_none" ? "Tiada pembuat" : o.by)}</td></tr>` : ""}</table>`;
  const miniHead = `<div class="br-mini"><b>LAPORAN ANGGARAN PERBELANJAAN</b><span>${esc(label)} · ${esc(sub)} (sambungan)</span></div>`;
  const thead = `<colgroup><col style="width:4%"><col style="width:9%"><col style="width:28%"><col style="width:9%"><col style="width:12%"><col style="width:7%"><col style="width:8%"><col style="width:13%"><col style="width:10%"></colgroup><thead><tr><th>Bil.</th><th>Tarikh</th><th>Butiran Pembelian</th><th>Pembuat</th><th>Pembekal</th><th>Kaedah</th><th>Status</th><th>Tempoh 601 hingga Indent</th><th>Jumlah (B$)</th></tr></thead>`;
  const shell = (first, body, no, tot)=>`<div class="a4 land rep budrep">${first ? firstHead : miniHead}<div class="br-body"><table class="br-tbl">${thead}<tbody>${body}</tbody></table></div><div class="br-foot"><span>Dijana pada ${stamp}${by ? " oleh " + esc(by) : ""}</span><span>Muka surat ${no} / ${tot}</span></div></div>`;
  // measure with a hidden page, so no row is ever cut at the bottom
  const m = document.createElement("div"); m.style.cssText = "position:absolute;left:-10000px;top:0;visibility:hidden"; document.body.appendChild(m);
  const pages = []; let first = true, here = [], tb, body;
  const start = ()=>{ m.innerHTML = shell(first, "", 0, 0); tb = m.querySelector(".br-tbl tbody"); body = m.querySelector(".br-body"); };
  start();
  for(const r of rows){
    tb.insertAdjacentHTML("beforeend", r.html);
    if(body.scrollHeight > body.clientHeight + 1 && here.length){
      tb.lastElementChild.remove();
      let carry = []; while(here.length > 1 && here[here.length - 1].kind === "grp"){ carry.unshift(here.pop()); tb.lastElementChild.remove(); }
      pages.push({first, rows: here}); first = false; here = carry; start(); carry.forEach(c=>tb.insertAdjacentHTML("beforeend", c.html)); tb.insertAdjacentHTML("beforeend", r.html);
    }
    here.push(r);
  }
  pages.push({first, rows: here}); m.remove();
  return pages.map((pg, i)=>shell(pg.first, pg.rows.map(r=>r.html).join(""), i + 1, pages.length)).join("");
}
function openBudgetReport(o){
  brOpt = Object.assign({detail: true}, o);
  const heads = headsFor(o.y, o.c), hn = brAll(o, heads) ? "Semua tajuk" : brIdx(o, heads).map(i=>heads[i].t).join(", ").slice(0, 90);
  pvVO = false; pvForm = "budget"; pvEdit = false; pvDraft = null;
  pvName = `Laporan Anggaran ${o.y} ${CAT_LABEL[o.c]} - ${hn}${o.by ? " - " + (o.by === "_none" ? "Tiada pembuat" : o.by) : ""}`.replace(/[\\/:*?"<>|]/g, "-").trim();
  $("#pvTitle").textContent = "Laporan Anggaran";
  $("#pvHint").textContent = "Semua pembelian di bawah anggaran ini. Muat turun PDF atau cetak.";
  $("#pvSave").hidden = true; $("#pvWord").hidden = true;
  $("#pageSize").textContent = "@media print{@page{size:A4 landscape;margin:0}}";
  renderPv();
  if(LANG === "en") translatePages();
  $("#printView").showModal();
  requestAnimationFrame(fitPages);
  try{ audit("Opened budget report", pvName, ""); }catch(e){}
}
(function(){
  /* the creator filter builds itself if an older index.html is still cached, so the report dialog can never break */
  const ensureBy = ()=>{
    if(!$("#brBy")){
      const w = document.createElement("label"); w.className = "br-f"; w.id = "brByWrap";
      w.innerHTML = `<span>Pembuat</span><select id="brBy"></select>`;
      const h = $("#brHead"), host = h && h.closest ? h.closest("label") : null;
      if(host && host.parentNode) host.parentNode.insertBefore(w, host.nextSibling); else if($("#brDetail")) $("#brDetail").closest("label").before(w);
    }
    return $("#brBy");
  };
  /* expenditure heads: tick one, two or three heads (or all) instead of a single-choice list */
  const ensureHead = ()=>{
    const h = $("#brHead");
    if(h && h.tagName === "SELECT"){
      const lab = h.closest("label"), box = document.createElement("div"); box.className = "br-f"; box.innerHTML = `<span>Tajuk Perbelanjaan</span><div id="brHead" class="br-multi"></div>`;
      lab.replaceWith(box);
    }
    if(!document.getElementById("brMultiCss")){ const st = document.createElement("style"); st.id = "brMultiCss";
      st.textContent = `.br-multi{border:1px solid var(--line,#d0d5dd);border-radius:10px;max-height:210px;overflow:auto;padding:4px;background:var(--card,#fff)}.br-opt{display:flex;gap:10px;align-items:flex-start;padding:8px 10px;border-radius:8px;cursor:pointer;font-weight:400}.br-opt:hover{background:rgba(0,0,0,.05)}.br-opt input{margin-top:3px;flex:none}.br-optall{font-weight:700}`; document.head.appendChild(st); }
    const m = $("#brHead"); if(m && !m.dataset.on){ m.dataset.on = "1";
      m.addEventListener("change", e=>{
        const all = m.querySelector('input[value="all"]'), ones = [...m.querySelectorAll('input:not([value="all"])')];
        if(e.target === all){ if(all.checked) ones.forEach(x=>x.checked = false); else all.checked = true; }
        else { all.checked = !ones.some(x=>x.checked); }
      }); }
  };
  const headVal = ()=>{ const m = $("#brHead"); if(!m) return "all"; const ones = [...m.querySelectorAll('input:not([value="all"]):checked')].map(x=>x.value); return ones.length ? ones : "all"; };
  const fill = ()=>{
    ensureBy();
    const ys = yearsList(), y = $("#brYear").value || (ys.includes(bYear) ? bYear : (ys.includes(curYear()) ? curYear() : ys[ys.length - 1])), c = $("#brCat").value || "Sekolah";
    $("#brYear").innerHTML = ys.map(v=>`<option value="${esc(v)}" ${v === y ? "selected" : ""}>${esc(v)}</option>`).join("");
    $("#brCat").innerHTML = CATS.map(v=>`<option value="${esc(v)}" ${v === c ? "selected" : ""}>${esc(CAT_LABEL[v])}</option>`).join("");
    const heads = headsFor($("#brYear").value, $("#brCat").value);
    ensureHead();
    $("#brHead").innerHTML = `<label class="br-opt br-optall"><input type="checkbox" value="all" checked><span>Semua tajuk</span></label>` + heads.map((b, i)=>`<label class="br-opt"><input type="checkbox" value="${i}"><span>${esc(b.t)}</span></label>`).join("");
    { const keep = $("#brBy").value, yy = $("#brYear").value, cc = $("#brCat").value, cnt = {}; let none = 0;
      items.filter(it=>isLive(it) && yearOf(it) === yy && catOf(it) === cc).forEach(it=>{ if(it.createdBy) cnt[it.createdBy] = (cnt[it.createdBy] || 0) + 1; else none++; });
      const names = Object.keys(cnt).sort((a, b)=>a.localeCompare(b));
      $("#brBy").innerHTML = `<option value="">Semua pembuat</option>` + names.map(n=>`<option value="${esc(n)}">${esc(n)} (${cnt[n]})</option>`).join("") + (names.length && none ? `<option value="_none">Tiada pembuat (${none})</option>` : "");
      $("#brBy").value = [...$("#brBy").options].some(o=>o.value === keep) ? keep : ""; $("#brByWrap").style.display = names.length ? "" : "none"; }
  };
  $("#navRep").onclick = ()=>{ const c = $("#fCat").value; $("#brYear").value = ""; ensureBy().value = ""; $("#brCat").value = CATS.includes(c) ? c : "Sekolah"; fill(); $("#brDlg").showModal(); };
  $("#brYear").onchange = ()=>fill(); $("#brCat").onchange = ()=>fill();
  $("#brClose").onclick = ()=>$("#brDlg").close();
  $("#brGo").onclick = ()=>{ const o = {y: $("#brYear").value, c: $("#brCat").value, head: headVal(), by: ($("#brBy") || {}).value || "", detail: $("#brDetail").checked}; $("#brDlg").close(); openBudgetReport(o); };
  const fromLink = e=>{ const r = e.target.closest ? e.target.closest("[data-rep]") : null; if(!r) return false; e.stopPropagation(); e.preventDefault(); const [y, c, h] = r.dataset.rep.split("|"); openBudgetReport({y, c, head: h, detail: true}); return true; };
  document.addEventListener("click", e=>{ fromLink(e); }, true);
  document.addEventListener("keydown", e=>{ if((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("[data-rep]")) fromLink(e); }, true);
})();
/* ---------- Extra 601 forms (Variation order and Add budget) ---------- */
function voRowHTML(l){
  l = l || {}; const q = l.qty == null ? "" : l.qty, range = isRangeQty(q);
  return `<tr><td><textarea data-i="desc" placeholder="cth. barang tambahan">${esc(l.desc)}</textarea></td><td><input class="num" data-i="qty" type="text" inputmode="text" autocomplete="off" placeholder="1 atau 10-20" value="${esc(q)}"></td><td><input class="num" data-i="unitPrice" type="number" min="0" step="0.01" value="${esc(l.unitPrice)}"></td><td class="tot"><input class="num" data-i="total" type="number" min="0" step="0.01" placeholder="Taip jumlah" value="${esc(l.total != null && l.total !== "" ? l.total : "")}" title="Jumlah boleh diubah secara manual" ${(l.total != null && l.total !== "" && Number(l.total) !== (Number(q) || 0) * (Number(l.unitPrice) || 0)) ? 'data-manual="1"' : ""}></td><td><button type="button" class="mini" data-vo-rm aria-label="Buang baris">✕</button></td></tr>`;
}
function voBoxHTML(it, K){
  const v = it.stages?.[K.k] || {}, heads = headsFor(yearOf(it), catOf(it)), lines = (v.lines && v.lines.length) ? v.lines : [{}];
  return `<div class="step vo ${v.done ? "done" : ""}" data-k="${K.k}">
 <span class="dot">+</span>
 <div class="card">
  <div class="card-top"><strong>601<small>${K.title}</small></strong><span class="chks"><label class="chk"><input type="checkbox" data-f="done" ${v.done ? "checked" : ""}> Selesai</label></span></div>
  <div class="fields">
   <label class="f">Tarikh 601<input type="date" data-f="date" value="${esc(v.date || "")}"></label>
   <label class="f full">Tajuk Perbelanjaan<select data-f="budgetHead"><option value="">– Pilih tajuk perbelanjaan –</option>${heads.map(b=>`<option value="${esc(b.t)}" ${b.t === v.budgetHead ? "selected" : ""}>${esc(b.t)}</option>`).join("")}${v.budgetHead && !heads.some(b=>b.t === v.budgetHead) ? `<option value="${esc(v.budgetHead)}" selected>${esc(v.budgetHead)}</option>` : ""}</select></label>
   <label class="f">Anggaran yang diluluskan (B$)<input type="number" step="0.01" min="0" data-f="approvedBudget" value="${esc(v.approvedBudget || "")}"></label>
   <div class="items-block vo-items full" data-f="vitems" data-type="vitems"><h4>Senarai Barang</h4>
    <div class="items-wrap"><table class="items"><thead><tr><th>Keterangan Barang / Kerja</th><th>Kuantiti</th><th>Harga Seunit (B$)</th><th>Jumlah</th><th></th></tr></thead><tbody class="vo-rows">${lines.map(voRowHTML).join("")}</tbody></table></div>
    <div class="items-foot"><button type="button" class="mini" data-vo-add>Tambah barang</button><strong class="vo-total">Jumlah B$0.00</strong></div>
   </div>
   <label class="f full">Ulasan mengenai keperluan / penyediaan kerja<textarea data-f="notes" rows="3">${esc(v.notes || "")}</textarea></label>
   <label class="f full">Catatan<input data-f="note" value="${esc(v.note || "")}"></label>
   <div class="f full"><a href="#" class="btn" role="button" data-vo-print="${K.k}">${K.btn}</a></div>
  </div>
 </div>
</div>`;
}
function voHTML(it, st601){
  if(!(st601 && needsMinit(it))) return "";
  return XKINDS.filter(K=>st601[K.on]).map(K=>voBoxHTML(it, K)).join("");
}
function wireVO(){
  document.querySelectorAll("#steps .step.vo").forEach(box=>{
    const rows = box.querySelector(".vo-rows"), totEl = box.querySelector(".vo-total");
    const calc = ()=>{ let sum = 0; rows.querySelectorAll("tr").forEach(tr=>{ const q = tr.querySelector('[data-i="qty"]').value, u = Number(tr.querySelector('[data-i="unitPrice"]').value) || 0, ti = tr.querySelector('[data-i="total"]'); let t; if(ti.dataset.manual === "1" || isRangeQty(q)){ t = Number(ti.value) || 0; } else { t = (Number(q) || 0) * u; ti.value = t ? t.toFixed(2) : ""; } sum += t; }); totEl.textContent = "Jumlah " + money(sum); };
    rows.addEventListener("input", e=>{ const ti = e.target.closest ? e.target.closest('[data-i="total"]') : null; if(ti){ if(ti.value === "") delete ti.dataset.manual; else ti.dataset.manual = "1"; } calc(); });
    box.querySelector("[data-vo-add]").onclick = ()=>{ rows.insertAdjacentHTML("beforeend", voRowHTML({})); calc(); };
    rows.addEventListener("click", e=>{ const b = e.target.closest("[data-vo-rm]"); if(!b) return; b.closest("tr").remove(); if(!rows.children.length) rows.insertAdjacentHTML("beforeend", voRowHTML({})); calc(); });
    const sel = box.querySelector('[data-f="budgetHead"]'), ab = box.querySelector('[data-f="approvedBudget"]');
    sel.addEventListener("change", ()=>{ const d = draftFromForm(), b = headsFor(yearOf(d), catOf(d)).find(h=>h.t === sel.value); if(b && ab) ab.value = b.amt; });
    box.querySelector("[data-vo-print]").onclick = e=>{ e.preventDefault(); openPrintVO(box.dataset.k); };
    calc();
  });
}
{ const w = wireSteps; wireSteps = function(){ w.apply(this, arguments); wireVO(); }; }
document.addEventListener("change", e=>{
  const t = e.target; if(!t || !t.matches) return;
  const K = XKINDS.find(x=>t.matches(`#steps [data-f="${x.on}"]`)); if(!K) return;
  if(!t.checked){ const cur = readSteps()[K.k]; if(cur) draftExtra[K.k] = cur; }
  refreshSteps();
});
let pvVO = false;
function openPrintVO(kind){
  const K = XKINDS.find(x=>x.k === kind) || XKINDS[0];
  const d = draftFromForm(), v = d.stages[K.k] || {}, pd = JSON.parse(JSON.stringify(d));
  pd.lines = (v.lines || []).map(l=>({...l})); pd.notes = v.notes || ""; pd.budgetHead = v.budgetHead || ""; pd.approvedBudget = v.approvedBudget || ""; pd.inBudget = v.inBudget || d.inBudget || "";
  pd.stages = {s601: {date: v.date || "", other1: v.other1 || "", other2: v.other2 || ""}};
  pvVO = K.k; pvForm = "601"; pvEdit = canEdit; pvDraft = pd;
  const f = FORMS["601"];
  pvName = `${d.fileNo ? d.fileNo + " - " : ""}601 ${K.name} ${d.title || "Pembelian"}`.replace(/[\\/:*?"<>|]/g, "-").trim();
  $("#pvWord").hidden = false;
  $("#pvTitle").textContent = K.btn;
  $("#pvHint").textContent = pvEdit ? `Taip dalam kotak kuning untuk mengisi borang. Tutup akan mengekalkan perubahan dalam ${K.hint}; Simpan akan menyimpannya.` : `Pratonton borang dengan butiran ${K.name} ini.`;
  $("#pvSave").hidden = !pvEdit;
  $("#pageSize").textContent = `@media print{@page{size:${f.page};margin:0}}`;
  renderPv(); $("#printView").showModal(); modPages(); fitPages();
}
/* Requested amount: the first 601 total, followed by + the total of each extra 601 (Varian Order / Tambah Budget) */
function reqText(it, fmt){
  const main = itemsTotal((it.lines || []).filter(l=>l.desc || l.qty || l.unitPrice || l.total));
  const parts = [main].concat(extrasOf(it).map(x=>x.amt)).filter((v, i)=>v > 0 || (i === 0 && main > 0));
  return parts.map(v=>fmt(v)).join(" + ");
}
/* ---------- Rujukan Minit: reference numbers of the Tender support minute and the Tender minutes ---------- */
const MN_KINDS = [
  {k:"pu", label:"Minit Permohonan kepada PPU", ex:"37", pad:1, fmt:n=>`(${n})YSHHB/TM/TAWARAN`},
  {k:"support", label:"Minit Sokongan / T-606", ex:"037", pad:3, fmt:n=>`(${n})YSHHB/TM/TAWARAN/T606`},
  {k:"vo", label:"Minit Variation Order / T-613", ex:"037", pad:3, fmt:n=>`(${n})JKT YSHHB/TN/BTM/${curYear()}`},
  {k:"t607", label:"Rujukan T-607", ex:"154", pad:3, fmt:n=>`YSHHB/TM/024/${curYear()}/${n}`},
  {k:"letter", label:"Surat Setuju Terima / Penolakan", ex:"258", pad:1, fmt:n=>`(${n})YSHHB/TM/TAWARAN(A)-2`}
];
const mnNorm = r=>({...r, kind: r.kind === "tender" ? "pu" : r.kind});
const MN_LS = "apt-minit";
let minitRows = [], mnKind = "pu", mnEditId = null, mnDelArmed = false;
try{ const a = JSON.parse(localStorage.getItem(MN_LS) || "[]"); if(Array.isArray(a)) minitRows = a.filter(r=>r && typeof r === "object").map(mnNorm); }catch(e){}
const mnKindOf = k=>MN_KINDS.find(x=>x.k === k) || MN_KINDS[0];
const mnNum = r=>{
  const ref = String(r.ref || "");
  if(r.kind === "t607"){ const m = ref.match(/(\d{4})\s*\/\s*(\d+)\s*$/); return m ? (+m[1]) * 100000 + (+m[2]) : -1; }
  const m = ref.match(/\((\d+)\)/); return m ? parseInt(m[1], 10) : -1;
};
function mnNext(kind){ const K = mnKindOf(kind); let nums = mnAll().filter(r=>r.kind === kind).map(mnNum).filter(n=>n >= 0);
  if(kind === "t607"){ const y = +curYear(); nums = nums.filter(n=>Math.floor(n / 100000) === y).map(n=>n % 100000); } return K.fmt(String((nums.length ? Math.max(...nums) : 0) + 1).padStart(K.pad || 1, "0")); }
/* The same number (for example 046) may be used only once in one tab */
function mnDup(kind, ref, selfId){
  const n = mnNum({ref, kind}), low = String(ref || "").trim().toLowerCase();
  return mnAll().find(r=>r.kind === kind && r.id !== selfId && (n >= 0 ? mnNum(r) === n : String(r.ref || "").trim().toLowerCase() === low)) || null;
}
const mnDupMsg = ref=>{ const m = String(ref || "").match(/\((\d+)\)/) || String(ref || "").match(/\/(\d+)\s*$/); return m ? `Nombor ${m[1]} sudah wujud dalam senarai ini. Sila gunakan nombor lain.` : "Rujukan ini sudah wujud. Sila gunakan rujukan lain."; };
function mnWarn(){ const ref = $("#mnERef").value, d = ref.trim() ? mnDup($("#mnEKind").value, ref, mnEditId) : null, w = $("#mnEWarn"); w.hidden = !d; if(d) w.textContent = mnDupMsg(ref); return !!d; }
function mnSorted(kind){ return mnAll().filter(r=>r.kind === kind).sort((a, b)=>(mnNum(b) - mnNum(a)) || String(b.date || "").localeCompare(String(a.date || "")) || (b.updated || 0) - (a.updated || 0)); }
function renderMinit(){
  const dlg = $("#mnDlg"); if(!dlg || !dlg.open) return;
  const K = mnKindOf(mnKind), q = ($("#mnQ").value || "").trim().toLowerCase();
  document.querySelectorAll("#mnDlg [data-cnt]").forEach(n=>n.textContent = mnAll().filter(r=>r.kind === n.dataset.cnt).length);
  document.querySelectorAll("#mnDlg [data-mk]").forEach(b=>b.setAttribute("aria-selected", String(b.dataset.mk === mnKind)));
  $("#mnHint").textContent = "Format: " + K.fmt(K.ex); $("#mnAdd").hidden = !canEdit;
  const rows = mnSorted(mnKind).filter(r=>!q || [r.ref, r.subject, r.purchaseName, r.note].some(v=>String(v || "").toLowerCase().includes(q)));
  $("#mnList").innerHTML = rows.length ? rows.map(r=>`<div class="mn-row"><div class="mn-main"><b class="mn-ref">${esc(r.ref)}</b>${r.auto ? `<span class="mn-auto">Auto</span>` : ""}<span class="mn-date">${esc(mnWhen(r.date))}</span></div>${mnDupTxt(r)}${r.subject ? `<div class="mn-sub">${esc(r.subject)}</div>` : ""}${r.purchaseName ? `<div class="mn-pur">Pembelian: ${items.some(x=>x.id === r.purchaseId) ? `<a href="#" data-mn-open="${esc(r.purchaseId)}">${esc(r.purchaseName)}</a>` : esc(r.purchaseName)}</div>` : ""}${r.note ? `<div class="mn-note">${esc(r.note)}</div>` : ""}<div class="mn-act"><button type="button" class="btn mini" data-mn-copy="${esc(r.id)}">Salin</button>${canEdit && !r.auto ? `<button type="button" class="btn mini" data-mn-edit="${esc(r.id)}">Sunting</button>` : ""}</div></div>`).join("") : `<p class="set-note mn-none">${q ? "Tiada padanan." : "Tiada rujukan lagi."}</p>`;
}
function mnOpenEdit(id){
  const r = id ? minitRows.find(x=>x.id === id) : null, K = mnKindOf(r ? r.kind : mnKind);
  mnEditId = r ? r.id : null; mnDelArmed = false;
  $("#mnEKind").value = K.k; $("#mnETitle").textContent = r ? "Sunting rujukan" : "Tambah rujukan";
  $("#mnERef").value = r ? r.ref : mnNext(K.k); $("#mnEDate").value = r ? (r.date || "") : today(); $("#mnESub").value = r ? (r.subject || "") : ""; $("#mnENote").value = r ? (r.note || "") : "";
  const list = items.slice().sort((a, b)=>String(nameOf(a)).localeCompare(String(nameOf(b))));
  $("#mnEPur").innerHTML = `<option value="">– Tiada –</option>` + list.map(it=>`<option value="${esc(it.id)}">${esc(nameOf(it))}</option>`).join("");
  $("#mnEPur").value = r && list.some(it=>it.id === r.purchaseId) ? r.purchaseId : "";
  $("#mnEDel").hidden = !r; $("#mnEDel").textContent = "Padam";
  mnWarn(); $("#mnEdit").showModal(); setTimeout(()=>$("#mnERef").focus(), 50);
}
async function mnSave(){
  if(!canEdit){ toast("Anda tidak mempunyai kebenaran untuk mengubah rujukan."); return; }
  const kind = $("#mnEKind").value, ref = $("#mnERef").value.trim();
  if(!ref){ toast("Sila isi rujukan."); $("#mnERef").focus(); return; }
  if(mnWarn()){ toast(mnDupMsg(ref)); $("#mnERef").focus(); return; }
  const pit = items.find(x=>x.id === $("#mnEPur").value);
  const rec = {kind, ref: ref.slice(0, 120), date: /^\d{4}-\d{2}-\d{2}$/.test($("#mnEDate").value) ? $("#mnEDate").value : "", subject: $("#mnESub").value.trim().slice(0, 300), purchaseId: pit ? pit.id : "", purchaseName: pit ? nameOf(pit) : "", note: $("#mnENote").value.trim().slice(0, 500), by: (typeof me !== "undefined" && me && (me.name || me.id)) || "", updated: Date.now()};
  const id = mnEditId || "m" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  try{
    if(typeof db !== "undefined" && db && typeof col !== "undefined" && col){ await db.collection("minit").doc(id).set(rec); }
    else { const full = {...rec, id}, i = minitRows.findIndex(x=>x.id === id); if(i >= 0) minitRows[i] = full; else minitRows.push(full); try{ localStorage.setItem(MN_LS, JSON.stringify(minitRows)); }catch(e){} }
  }catch(e){ toast("Tidak dapat menyimpan rujukan. Cuba lagi."); return; }
  try{ audit(mnEditId ? "Edited minute reference" : "Added minute reference", ref, mnKindOf(kind).label); }catch(e){}
  $("#mnEdit").close(); toast("Rujukan disimpan."); renderMinit();
}
async function mnDelete(){
  if(!canEdit || !mnEditId) return;
  if(!mnDelArmed){ mnDelArmed = true; $("#mnEDel").textContent = "Tekan sekali lagi untuk padam"; return; }
  const r = minitRows.find(x=>x.id === mnEditId);
  try{
    if(typeof db !== "undefined" && db && typeof col !== "undefined" && col){ await db.collection("minit").doc(mnEditId).delete(); }
    else { minitRows = minitRows.filter(x=>x.id !== mnEditId); try{ localStorage.setItem(MN_LS, JSON.stringify(minitRows)); }catch(e){} }
  }catch(e){ toast("Tidak dapat memadam rujukan. Cuba lagi."); return; }
  try{ audit("Deleted minute reference", r ? r.ref : "", r ? mnKindOf(r.kind).label : ""); }catch(e){}
  $("#mnEdit").close(); toast("Rujukan dipadam."); renderMinit();
}
window.applyMinitRows = rows=>{ minitRows = rows.map(mnNorm); renderMinit(); };
$("#navMn").onclick = ()=>{ $("#mnQ").value = ""; mnKind = "pu"; $("#mnDlg").showModal(); renderMinit(); };
$("#mnClose").onclick = ()=>$("#mnDlg").close();
$("#mnQ").oninput = renderMinit;
document.querySelectorAll("#mnDlg [data-mk]").forEach(b=>b.onclick = ()=>{ mnKind = b.dataset.mk; renderMinit(); });
$("#mnAdd").onclick = ()=>mnOpenEdit(null);
$("#mnEClose").onclick = ()=>$("#mnEdit").close();
$("#mnERef").oninput = mnWarn; $("#mnESave").onclick = mnSave; $("#mnEDel").onclick = mnDelete;
$("#mnEPur").onchange = ()=>{ const it = items.find(x=>x.id === $("#mnEPur").value); if(it && !$("#mnESub").value.trim()) $("#mnESub").value = it.title || ""; };
$("#mnList").addEventListener("click", async e=>{
  const c = e.target.closest("[data-mn-copy]"), ed = e.target.closest("[data-mn-edit]"), op = e.target.closest("[data-mn-open]");
  if(c){ const r = mnAll().find(x=>x.id === c.dataset.mnCopy); if(!r) return; try{ await navigator.clipboard.writeText(r.ref); toast("Rujukan disalin."); }catch(err){ window.prompt("Salin rujukan ini:", r.ref); } }
  else if(ed){ mnOpenEdit(ed.dataset.mnEdit); }
  else if(op){ e.preventDefault(); $("#mnDlg").close(); openDlg(op.dataset.mnOpen); }
});
try{ Object.assign(AUDIT_MS, {"Added minute reference":"Menambah rujukan minit", "Edited minute reference":"Mengubah rujukan minit", "Deleted minute reference":"Memadam rujukan minit"}); }catch(e){}
/* ---------- Reference numbers typed in purchases fill the register by themselves ---------- */
const mnT = (ms, en)=>LANG === "en" ? en : ms;
const mnMonthTxt = d=>{ const m = /^(\d{4})-(\d{2})$/.exec(d || ""); return m ? ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][+m[2] - 1] + "-" + m[1] : ""; };
const mnWhen = d=>/^\d{4}-\d{2}-\d{2}$/.test(d || "") ? dmy(d) : mnMonthTxt(d);
function mnRefsOf(it){
  const st = it.stages || {}, a = st.awardLetter || {}, out = [];
  const add = (key, kind, ref, date, subject)=>{ ref = String(ref || "").trim(); if(ref) out.push({key, kind, ref, date: date || "", subject}); };
  add("minitP", "pu", st.minitP && st.minitP.ref, st.minitP && st.minitP.date, "Minit Permohonan kepada PPU");
  add("minitS", "support", st.minitS && st.minitS.ref, st.minitS && st.minitS.date, "Minit Sokongan / T-606");
  { const t7 = st.t607 || {}, r7 = String(t7.ref || "").trim(); add("t607", "t607", /^YSHHB\/TM\/?$/i.test(r7) ? "" : r7, t7.date, mnT("Memohon penyediaan Borang Pesanan", "Request to prepare the Order Form")); }
  add("award", "letter", a.ref, a.date, mnT("Surat Setuju Terima", "Award letter") + (a.awardTo ? ": " + a.awardTo : ""));
  (Array.isArray(a.rejectToList) ? a.rejectToList : []).forEach((x, i)=>add("rej" + i, "letter", x && x.ref, a.rejectDate, mnT("Surat Penolakan", "Rejection letter") + (x && x.name ? ": " + x.name : "")));
  return out;
}
function mnAutoRows(){ const out = []; items.forEach(it=>mnRefsOf(it).forEach(r=>out.push({id: `auto:${it.id}:${r.key}`, kind: r.kind, ref: r.ref, date: r.date, subject: r.subject, purchaseId: it.id, purchaseName: nameOf(it), auto: true}))); return out; }
const mnAll = ()=>minitRows.concat(mnAutoRows());
const mnLabel = r=>{ const n = mnNum(r); return n < 0 ? r.ref : r.kind === "t607" ? (n % 100000) + "/" + Math.floor(n / 100000) : String(n); };
const mnSame = (a, b)=>{ if(a.kind !== b.kind) return false; const n = mnNum(a), m = mnNum(b); return n >= 0 && m >= 0 ? n === m : String(a.ref || "").trim().toLowerCase() === String(b.ref || "").trim().toLowerCase(); };
function mnDupTxt(r){
  const o = mnAll().find(x=>x.id !== r.id && mnSame(x, r)); if(!o) return "";
  return `<div class="mn-dup">⚠ ${mnT("Nombor sama digunakan lebih daripada sekali.", "The same number is used more than once.")}${o.purchaseName && o.purchaseName !== r.purchaseName ? " " + mnT("Juga dalam pembelian: ", "Also in purchase: ") + esc(o.purchaseName) + "." : ""}</div>`;
}
/* a warning under the number while typing in a purchase (never blocks saving) */
const MN_WARN_SEL = '.step[data-k="minitP"] [data-f="ref"], .step[data-k="minitS"] [data-f="ref"], .step[data-k="t607"] [data-f="ref"], .step[data-k="awardLetter"] [data-f="ref"], .step[data-k="awardLetter"] input[data-l="ref"]';
function mnCheckWarn(){
  const box = $("#steps"); if(!box) return;
  const kindOf = el=>el.closest('.step[data-k="minitP"]') ? "pu" : el.closest('.step[data-k="minitS"]') ? "support" : el.closest('.step[data-k="t607"]') ? "t607" : "letter";
  const els = [...box.querySelectorAll(MN_WARN_SEL)], others = mnAll().filter(r=>r.purchaseId !== editingId);
  els.forEach(el=>{
    const row = el.closest(".lrow"), host = row || el.parentElement;
    let w = row ? (row.nextElementSibling && row.nextElementSibling.classList.contains("ref-warn") ? row.nextElementSibling : null) : host.querySelector(":scope > .ref-warn");
    const val = el.value.trim(), probe = {kind: kindOf(el), ref: val};
    const other = val ? others.find(r=>mnSame(r, probe)) : null, self = val && els.some(y=>y !== el && y.value.trim() && mnSame({kind: kindOf(y), ref: y.value}, probe));
    if(!other && !self){ if(w) w.hidden = true; return; }
    if(!w){ w = document.createElement("small"); w.className = "ref-warn"; if(row) row.insertAdjacentElement("afterend", w); else host.appendChild(w); }
    const label = mnLabel(probe);
    w.textContent = other ? `⚠ ${mnT("Nombor", "Number")} ${label} ${mnT("sudah digunakan", "is already used")}${other.purchaseName ? mnT(" dalam pembelian: ", " in purchase: ") + other.purchaseName : mnT(" dalam Senarai Rujukan", " in the References list")}. ${mnT("Sila semak.", "Please check.")}` : `⚠ ${mnT("Nombor", "Number")} ${label} ${mnT("digunakan lebih daripada sekali dalam pembelian ini.", "is used more than once in this purchase.")}`;
    w.hidden = false;
  });
}
function mnSaveWarn(rec){
  try{
    const mine = mnRefsOf(rec), others = mnAll().filter(r=>r.purchaseId !== rec.id), nums = [];
    mine.forEach((r, i)=>{ if(others.some(x=>mnSame(x, r)) || mine.some((y, j)=>j !== i && mnSame(y, r)))nums.push(mnLabel(r)); });
    const u = [...new Set(nums)]; if(!u.length) return "";
    return mnT(`Amaran: nombor rujukan ${u.join(", ")} digunakan lebih daripada sekali. Semak di Senarai Rujukan.`, `Warning: reference number ${u.join(", ")} is used more than once. Check it in References.`);
  }catch(e){ return ""; }
}
$("#steps").addEventListener("input", e=>{ if(e.target.matches && e.target.matches(MN_WARN_SEL)) mnCheckWarn(); });
{ const r0 = render; render = function(){ const x = r0.apply(this, arguments); try{ renderMinit(); }catch(e){} return x; }; }

/* sort list: ID sorting is added here too, so it appears even if an older index.html is still being served */
(function(){
  const s = document.getElementById("sort"); if(!s) return;
  const f = s.querySelector('option[value="file"]'); if(f) f.textContent = "Susun: ID terbaru";
  if(!s.querySelector('option[value="idold"]')){ const o = document.createElement("option"); o.value = "idold"; o.textContent = "Susun: ID terawal"; if(f) f.after(o); else s.prepend(o); }
})();
