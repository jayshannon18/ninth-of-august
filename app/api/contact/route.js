import { studio, services } from '../../../components/catalog';
import { clean, escape, send, validEmail } from '../mail';

export async function POST(request) {
  const data = await request.json().catch(() => null);
  const name = clean(data?.name,100).replace(/[\r\n]/g, ' ');
  const email = clean(data?.email,254);
  const message = clean(data?.message,5000);
  const phone = clean(data?.phone,40);
  const project = services.find(s => s.name === data?.projectType)?.name || 'Other';
  if (!name || !validEmail(email) || !message) {
    return Response.json({sent:false, error:'Check your name, email and message.'}, {status:400});
  }
  const sent = await send({
    to:process.env.CONTACT_EMAIL || studio.email, replyTo:email,
    subject:'New inquiry · ' + project + ' — ' + name,
    body:'<h3>' + escape(project) + '</h3><p>' + escape(name) + '<br/>' + escape(email) +
      (phone ? '<br/>' + escape(phone) : '') + '</p><p>' + escape(message).replace(/\n/g,'<br/>') + '</p>',
  });
  if (!sent) return Response.json({sent:false}, {status:503});
  await send({to:email,subject:'Your inquiry — 9th of August',
    body:'<p>Hi ' + escape(name) + ',</p><p>Thanks for reaching out. We received your inquiry and will follow up about your project. You can reply here with any additional details.</p>'});
  return Response.json({sent:true});
}
