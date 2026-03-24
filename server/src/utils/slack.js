import axios from 'axios';

const SLACK_WEBHOOK_URL = process.env.SLACK_WEBHOOK_URL || 'YOUR_SLACK_WEBHOOK_URL_HERE';

export const sendSlackNotification = async (deployment) => {
  const color = deployment.status === 'Success' ? '#4ade80' : '#fb7185';
  const emoji = deployment.status === 'Success' ? '🚀' : '❌';

  const message = {
    attachments: [
      {
        color: color,
        title: `${emoji} Deployment ${deployment.status}`,
        fields: [
          { title: 'Build ID', value: deployment.deployId, short: true },
          { title: 'Operator', value: deployment.user, short: true },
          { title: 'Branch', value: deployment.branch, short: true },
          { title: 'Time', value: new Date().toLocaleString(), short: true },
        ],
        footer: 'MERN DevOps Monitor',
      },
    ],
  };

  try {
    await axios.post(SLACK_WEBHOOK_URL, message);
    console.log('✅ Slack notification sent');
  } catch (err) {
    console.error('❌ Slack notification failed', err.message);
  }
};

export default { sendSlackNotification };

