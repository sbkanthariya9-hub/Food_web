import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Badge, Alert } from 'react-bootstrap';
import { contactAPI } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import Button from 'react-bootstrap/Button';

const Contacts = () => {
  const [contacts, setContacts] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchContacts();
  }, []);
const handleView = (contact) => {
  window.alert(
    `Name: ${contact.name}\nEmail: ${contact.email}\nSubject: ${contact.subject}\nMessage: ${contact.message}\nDate: ${new Date(contact.createdAt).toLocaleString()}`
  );
};
  const fetchContacts = async () => {
    try {
      const response = await contactAPI.getAll();
      setContacts(response.data.contacts || response.data);
      setStats(response.data.stats || {});
    } catch (error) {
      setError('Failed to load contacts.');
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id) => {
    try {
      await contactAPI.markAsRead(id);
      fetchContacts(); // Refresh contacts
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <Container fluid>
      <Row>
        <Col>
          <h2 className="mb-4">Contact Messages</h2>
        </Col>
      </Row>

      {error && <Alert variant="danger">{error}</Alert>}

      {/* Stats */}
      <Row className="mb-4">
        <Col lg={3} md={6} className="mb-3">
          <Card className="text-center">
            <Card.Body>
              <h3>{stats.total || 0}</h3>
              <p className="text-muted mb-0">Total Messages</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6} className="mb-3">
          <Card className="text-center">
            <Card.Body>
              <h3>{stats.unread || 0}</h3>
              <p className="text-muted mb-0">Unread</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6} className="mb-3">
          <Card className="text-center">
            <Card.Body>
              <h3>{stats.unanswered || 0}</h3>
              <p className="text-muted mb-0">Unanswered</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Contacts Table */}
      <Row>
        <Col>
          <Card>
            <Card.Header className="bg-primary text-white">
              <h5 className="mb-0">All Messages</h5>
            </Card.Header>
            <Card.Body>
              <Table responsive>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Subject</th>
                    <th>Message</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {contacts.map(contact => (
                    <tr key={contact._id}>
                      <td>{contact.name}</td>
                      <td>{contact.email}</td>
                      <td>{contact.subject}</td>
                      <td>
                        {contact.message.length > 50 
                          ? `${contact.message.substring(0, 50)}...` 
                          : contact.message
                        }
                      </td>
                      <td>
                        {!contact.isRead && <Badge bg="warning" className="me-1">Unread</Badge>}
                        {!contact.responded && <Badge bg="info">Unanswered</Badge>}
                      </td>
                      <td>{new Date(contact.createdAt).toLocaleDateString()}</td>
                      <td>
                        <Button variant="primary" size="sm" className="me-2" id='handleView' onClick={() => handleView(contact)}>
                          View
                        </Button>
                        {!contact.isRead && (
                          <Button 
                            variant="success" 
                            size="sm"
                            onClick={() => markAsRead(contact._id)}
                          >
                            Mark Read
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Contacts;