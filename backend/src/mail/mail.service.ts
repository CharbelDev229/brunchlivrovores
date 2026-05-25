import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { ConfigService } from '@nestjs/config';
import * as QRCode from 'qrcode';
import PDFDocument = require('pdfkit');

// Petit utilitaire de formatage monétaire (frontend: fmt)
const fmt = (n: number) => new Intl.NumberFormat('fr-FR').format(n);

export interface PartnerMailData {
  structureName: string;
  contactName: string;
  email: string;
  phone: string;
  packName: string;
  message?: string;
}

export interface TicketMailData {
  orderId: string;
  email: string;
  firstName: string;
  lastName: string;
  tickets: any[]; // { ticketNumber, ticketType, qrValue }
}

@Injectable()
export class MailService {
  constructor(
    private readonly mailer: MailerService,
    private readonly config: ConfigService,
  ) {}

  // ── Mail de Billetterie avec PDF ──────────────────────────────────────────
  async sendTicketEmail(data: TicketMailData): Promise<void> {
    const FRONTEND_URL = this.config.get<string>('FRONTEND_URL') || 'http://localhost:3000';
    const downloadLink = `${FRONTEND_URL}/billetterie/success?transaction_id=${data.orderId}`;
    
    // Générer les QR codes en Base64 pour l'intégration HTML
    const ticketsHtml = await Promise.all(data.tickets.map(async (t) => {
      const qrCodeDataUrl = await QRCode.toDataURL(t.qrValue, { width: 200, margin: 1, color: { dark: '#0f1c13', light: '#ffffff' } });
      return `
        <div style="border:1px solid #e5e7eb; border-radius:12px; padding:20px; margin-bottom:20px; text-align:center; background:#f9fafb;">
          <p style="margin:0 0 5px; font-weight:bold; color:#111827; font-size:18px; text-transform:uppercase;">${t.ticketType}</p>
          <p style="margin:0 0 15px; color:#6b7280; font-size:12px;">Billet N° ${t.ticketNumber}</p>
          <img src="${qrCodeDataUrl}" alt="QR Code Billet" style="width:180px; height:180px; border-radius:8px;" />
          <p style="margin:15px 0 0; color:#9ca3af; font-size:11px;">À présenter à l'entrée</p>
        </div>
      `;
    }));

    // 1. HTML Email
    const html = `
      <div style="font-family:'Segoe UI',sans-serif;max-width:600px;margin:0 auto;border:1px solid #e5e7eb;border-radius:16px;overflow:hidden">
        <div style="background:#0f1c13;padding:30px;text-align:center;">
          <h1 style="color:#fff;margin:0;">Votre billet pour un billet Vos billets pour plusieurs</h1>
          <p style="color:#4ade80;margin:10px 0 0;">Brunch des Livrovores</p>
        </div>
        <div style="padding:30px;background:#fff;">
          <p style="font-size:16px; color:#374151;">Bonjour <strong>${data.firstName} ${data.lastName}</strong>,</p>
          <p style="color:#4b5563; line-height:1.6;">Nous avons hâte de vivre un moment où votre épanouissement psychologique est notre grand souhait et notre préoccupation. 
Hâte que nous partagions ces moments forts, ludiques, inspirants et profondément enrichissants. Le 26 juillet 2026


Voici votre billet prêt à être  scanné à l'entrée le 26 juillet 2026.</p>
          
          
          <p style="color:#4b5563; font-size:13px;">Vous trouverez également une copie au format PDF en pièce jointe de cet email.Que cette aventure humaine nous grandisse tous ! À très bientôt pour vivre ce beau moment.</p>
          
          <div style="text-align:center; margin-top:30px; padding-top:20px; border-top:1px solid #e5e7eb;">
            <a href="${downloadLink}" style="display:inline-block; background:#17a34a; color:#fff; padding:12px 24px; text-decoration:none; border-radius:8px; font-weight:bold;">
              Télécharger / Afficher mes billets en ligne
            </a>
          </div>
        </div>
      </div>
    `;

    // 2. Générer le PDF
    const pdfBuffer = await this.generatePdfBuffer(data);

    // 3. Envoyer
    await this.mailer.sendMail({
      to: data.email,
      subject: `🎟️ Vos billets confirmés - Brunch des Livrovores`,
      html,
      attachments: [
        {
          filename: `Billets_Soxami_${data.orderId.substring(0,8)}.pdf`,
          content: pdfBuffer,
          contentType: 'application/pdf',
        },
      ],
    });
  }

  private async generatePdfBuffer(data: TicketMailData): Promise<Buffer> {
    const fs = require('fs');
    const path = require('path');
    
    // Générer les QR Codes d'abord car ils sont asynchrones (fond transparent ou blanc)
    const qrBuffers = await Promise.all(
      data.tickets.map((t) => QRCode.toBuffer(t.qrValue, { width: 110, margin: 0, color: { light: '#ffffff' } }))
    );

    // Essayer de charger le logo depuis le dossier `brunch` du workspace
    const logoPath = path.resolve(__dirname, '../../../brunch/src/assets/Brunch_Reduit.png');
    const hasLogo = fs.existsSync(logoPath);

    return new Promise((resolve, reject) => {
      // Créer un document où chaque page a la taille exacte du ticket (700x260 points)
      const doc = new PDFDocument({ size: [700, 260], margin: 0 });
      const buffers: Buffer[] = [];

      doc.on('data', buffers.push.bind(buffers));
      doc.on('end', () => resolve(Buffer.concat(buffers)));
      doc.on('error', reject);

      data.tickets.forEach((t, i) => {
        if (i > 0) doc.addPage({ size: [700, 260], margin: 0 });

        // Fond principal du billet (Crème)
        doc.roundedRect(20, 20, 660, 220, 16).fill('#f8f3e6');

        // Bandeau vertical doré à gauche
        doc.save();
        doc.roundedRect(20, 20, 20, 220, 16).clip();
        doc.rect(20, 20, 30, 220).fill('#b8860b');
        doc.restore();

        // TEXTE HAUT GAUCHE
        doc.fontSize(10).fillColor('#a08b6a').text('ASSOCIATION SÓ XÁ MÌ PRÉSENTE', 55, 45, { characterSpacing: 2 });

        // LOGO OU TITRE
        if (hasLogo) {
          doc.image(logoPath, 50, 70, { width: 200 });
        } else {
          doc.fontSize(30).fillColor('#17a34a').text('Brunch des Livrovores', 55, 75);
        }

        // SOUS-TITRE (Édition)
        doc.fontSize(11).fillColor('#6b7280').text('3ème Édition — Cotonou, Bénin', 55, 140);

        // LABELS : DATE / HEURE / TICKET
        doc.fontSize(9).fillColor('#a08b6a').text('DATE', 55, 180);
        doc.text('HEURE', 160, 180);
        doc.text('TICKET', 240, 180);

        // VALEURS : DATE / HEURE / TICKET
        doc.fontSize(13).fillColor('#111827');
        doc.text('26 Juil. 2026', 55, 195);
        doc.text('10:00', 160, 195);
        doc.text(t.ticketType, 240, 195);

        // SECTION CENTRALE : TARIF — utiliser le prix si disponible
        doc.fontSize(11).fillColor('#a08b6a').text('TARIF', 340, 45, { align: 'right', width: 140, characterSpacing: 1 });
        const priceValue = (t.price ?? t.unitPrice ?? null) as number | null;
        if (priceValue) {
          doc.fontSize(24).fillColor('#111827').text(fmt(priceValue), 340, 65, { align: 'right', width: 140 });
        } else {
          doc.fontSize(24).fillColor('#111827').text('PAYÉ', 340, 65, { align: 'right', width: 140 });
        }
        doc.fontSize(11).fillColor('#9ca3af').text('FCFA', 340, 95, { align: 'right', width: 140 });

        // NUMÉRO DU TICKET
        doc.fontSize(11).fillColor('#d1d5db').text(`TICKET  ${t.ticketNumber}`, 320, 195, { characterSpacing: 2 });

        // LIGNE DE DÉCHIRURE (PERFORATION)
        doc.save();
        doc.strokeColor('#d1d5db').dash(4, { space: 5 }).lineWidth(1);
        doc.moveTo(510, 30).lineTo(510, 230).stroke();
        doc.restore();

        // ENCOCHES HAUT ET BAS (Cercles blancs imitant le fond externe)
        doc.circle(510, 20, 9).fill('#ffffff'); 
        doc.circle(510, 240, 9).fill('#ffffff');

        // PANNEAU DROIT (Souche) - QR CODE
        doc.roundedRect(535, 40, 110, 110, 8).fill('#ffffff'); // Fond blanc pour contraste du QR
        doc.image(qrBuffers[i], 535, 40, { width: 110 });

        // FAUX CODE-BARRES POUR LE STYLE
        doc.save();
        doc.strokeColor('#a08b6a').lineWidth(1);
        for(let j=0; j<25; j++) {
            let h = Math.random() * 20 + 15;
            let w = Math.random() > 0.5 ? 2 : 1;
            doc.lineWidth(w).moveTo(540 + j*3.5, 160).lineTo(540 + j*3.5, 160 + h).stroke();
        }
        doc.restore();

        // TYPE DE TICKET À DROITE
        doc.fontSize(12).fillColor('#111827').text(t.ticketType.toUpperCase(), 535, 205, { align: 'center', width: 110, characterSpacing: 2 });
        
        // MENTIONS LÉGALES DROITE
        doc.fontSize(8).fillColor('#9ca3af').text('SXM - 26.07.26', 535, 222, { align: 'center', width: 110, characterSpacing: 1 });
      });

      doc.end();
    });
  }

  // ── Mail de confirmation → partenaire ──────────────────────────────────
  async sendPartnerConfirmation(data: PartnerMailData): Promise<void> {
    await this.mailer.sendMail({
      to: data.email,
      subject: `✅ Demande de partenariat reçue — ${data.packName}`,
      html: this.buildConfirmationHtml(data),
    });
  }

  // ── Mail de notification → propriétaire ───────────────────────────────
  async sendOwnerNotification(data: PartnerMailData): Promise<void> {
    await this.mailer.sendMail({
      to: this.config.get<string>('MAIL_OWNER') || this.config.get<string>('MAIL_USER'),
      subject: `🔔 Nouvelle demande de partenariat — ${data.structureName}`,
      html: this.buildNotificationHtml(data),
    });
  }

  // ── Templates HTML ─────────────────────────────────────────────────────
  private buildConfirmationHtml(data: PartnerMailData): string {
    return `
      <div style="font-family:'Segoe UI',sans-serif;max-width:560px;margin:0 auto;border:1px solid #e5e7eb;border-radius:16px;overflow:hidden">
        <div style="background:#0f1c13;padding:32px 40px">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:20px">
            <span style="width:8px;height:8px;border-radius:50%;background:#17a34a;display:inline-block"></span>
            <span style="color:#17a34a;font-size:11px;text-transform:uppercase;letter-spacing:0.14em;font-weight:600">Partenariat</span>
          </div>
          <h1 style="color:#fff;font-size:24px;margin:0 0 8px">Demande bien reçue ✅</h1>
          <p style="color:#9ca3af;font-size:13px;margin:0">Notre équipe vous contactera sous <strong style="color:#4ade80">48h</strong>.</p>
        </div>
        <div style="padding:32px 40px;background:#fff">
          <p style="color:#374151;font-size:14px;line-height:1.6;margin-top:0">
            Bonjour <strong>${data.contactName}</strong>,<br/>
            Nous avons bien enregistré votre demande de partenariat pour <strong>${data.structureName}</strong>.
          </p>
          <div style="background:#f9fafb;border-radius:12px;padding:20px 24px;margin:20px 0">
            <p style="color:#6b7280;font-size:11px;text-transform:uppercase;letter-spacing:0.1em;margin:0 0 14px;font-weight:600">Récapitulatif</p>
            ${this.row('Structure', data.structureName)}
            ${this.row('Contact', data.contactName)}
            ${this.row('Pack choisi', data.packName)}
            ${this.row('Téléphone', data.phone)}
            ${data.message ? this.row('Message', data.message) : ''}
          </div>
        </div>
      </div>
    `;
  }

  private buildNotificationHtml(data: PartnerMailData): string {
    return `
      <div style="font-family:'Segoe UI',sans-serif;max-width:560px;margin:0 auto;border:1px solid #e5e7eb;border-radius:16px;overflow:hidden">
        <div style="background:#111827;padding:28px 40px">
          <h1 style="color:#fff;font-size:20px;margin:0 0 4px">🔔 Nouvelle demande de partenariat</h1>
        </div>
        <div style="padding:32px 40px;background:#fff">
          <div style="background:#f9fafb;border-radius:12px;padding:20px 24px">
            ${this.row('Structure', data.structureName)}
            ${this.row('Contact', data.contactName)}
            ${this.row('Email', data.email)}
            ${this.row('Téléphone', data.phone)}
            ${this.row('Pack', data.packName)}
          </div>
        </div>
      </div>
    `;
  }

  private row(label: string, value: string): string {
    return `
      <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #e5e7eb;font-size:13px">
        <span style="color:#9ca3af;font-weight:500">${label}</span>
        <span style="color:#111827;text-align:right;max-width:60%">${value}</span>
      </div>
    `;
  }
}
