import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Link,
  Row,
  Column,
} from "@react-email/components";
import * as React from "react";

interface OrderEmailProps {
  orderId: string;
  customerName: string;
  items: any[];
  totalAmount: number;
  shippingAddress: string;
}

export const OrderConfirmationEmail = ({
  orderId,
  customerName,
  items,
  totalAmount,
  shippingAddress,
}: OrderEmailProps) => {
  return (
    <Html lang="en">
      <Head />
      <Body style={{ backgroundColor: "#f8f9fa", fontFamily: "sans-serif", margin: 0, padding: 0 }}>
        <Container style={{ maxWidth: "600px", margin: "40px auto", backgroundColor: "#ffffff", borderRadius: "12px", overflow: "hidden", border: "1px solid #eeeeee" }}>

          {/* Black Header */}
          <Section style={{ backgroundColor: "#000000", padding: "30px", textAlign: "center" }}>
            <Text style={{ color: "#ffffff", fontSize: "20px", fontWeight: "800", letterSpacing: "4px", textTransform: "uppercase", margin: 0 }}>
              NEXUS MART
            </Text>
          </Section>

          {/* Main Message */}
          <Section style={{ padding: "40px 30px 20px 30px", textAlign: "center" }}>
            <Text style={{ fontSize: "24px", fontWeight: "700", color: "#000000", margin: "0 0 12px 0" }}>
              Thank you for your order!
            </Text>
            <Text style={{ fontSize: "15px", color: "#555555", lineHeight: "1.6", margin: 0 }}>
              Hi <strong>{customerName}</strong>, we've received your order and are currently processing it. You'll receive another email once your items have shipped.
            </Text>
          </Section>

          {/* Order Details (Dashed Box) - FIXED FOR OVERFLOW */}
          <Section style={{ padding: "10px 30px" }}>
            <Section style={{ padding: "20px", backgroundColor: "#fcfcfc", border: "1px dashed #dddddd", borderRadius: "8px" }}>
              <table width="100%" style={{ tableLayout: "fixed", borderCollapse: "collapse" }}>
                <tr>
                  <td style={{ width: "40%", verticalAlign: "top" }}>
                    <Text style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#999999", fontWeight: "700", margin: "0 0 4px 0" }}>
                      Order ID
                    </Text>
                    <Text style={{ fontSize: "12px", color: "#1a1a1a", fontWeight: "500", fontFamily: "monospace", margin: 0 }}>
                      {orderId}
                    </Text>

                    <Text style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#999999", fontWeight: "700", margin: "15px 0 4px 0" }}>
                      Payment Method
                    </Text>
                    <Text style={{ fontSize: "14px", color: "#1a1a1a", fontWeight: "500", margin: 0 }}>
                      Cash on Delivery (COD)
                    </Text>
                  </td>
                  <td style={{ width: "60%", verticalAlign: "top", paddingLeft: "20px" }}>
                    <Text style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#999999", fontWeight: "700", margin: "0 0 4px 0" }}>
                      Shipping To
                    </Text>
                    <Text style={{ fontSize: "14px", color: "#1a1a1a", fontWeight: "500", lineHeight: "1.4", margin: 0, wordBreak: "break-word" }}>
                      {shippingAddress}
                    </Text>
                  </td>
                </tr>
              </table>
            </Section>
          </Section>


          {/* Items Summary - THE LOOP */}
          <Section style={{ padding: "20px 30px" }}>
            <Text style={{ fontSize: "13px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", borderBottom: "1px solid #eeeeee", paddingBottom: "10px", margin: "0 0 10px 0", display: "block" }}>
              Order Summary
            </Text>
            {items.map((item, index) => (
              <Row key={index} style={{ padding: "12px 0", borderBottom: "1px solid #f8f8f8" }}>
                <Column>
                  <Text style={{ fontSize: "14px", fontWeight: "600", color: "#1a1a1a", margin: 0 }}>{item.name}</Text>
                  <Text style={{ fontSize: "12px", color: "#888888", marginTop: "3px", margin: 0 }}>
                    Size: {item.selectedSize} | Color: {item.selectedColor} | Qty: {item.quantity}
                  </Text>
                </Column>
                <Column align="right">
                  <Text style={{ fontSize: "14px", fontWeight: "700", color: "#000000", margin: 0 }}>
                    ${(item.price * item.quantity).toLocaleString()}
                  </Text>
                </Column>
              </Row>
            ))}
          </Section>

          {/* Black Total Amount Card */}
          <Section style={{padding: "20px 30px 40px 30px",}}>
            <Section style={{ padding: "22px", backgroundColor: "#000000", borderRadius: "10px" }}>
              <Row>
                <Column>
                  <Text style={{ fontSize: "13px", color: "#ffffff", opacity: "0.8", letterSpacing: "0.5px", margin: 0 }}>
                    Amount to be paid on delivery
                  </Text>
                </Column>
                <Column align="right">
                  <Text style={{ fontSize: "24px", fontWeight: "800", color: "#ffffff", margin: 0 }}>
                    ${totalAmount.toLocaleString()}
                  </Text>
                </Column>
              </Row>
            </Section>
          </Section>

          {/* Footer */}
          <Section style={{ padding: "30px", textAlign: "center", backgroundColor: "#f8f9fa" }}>
            <Text style={{ fontSize: "12px", color: "#999999", lineHeight: "1.8", margin: 0 }}>
              Questions? <Link href="mailto:support@nexusmart.com" style={{ color: "#000000", textDecoration: "none", fontWeight: "600" }}>Contact Support</Link>
            </Text>
            <Text style={{ fontSize: "12px", color: "#999999", lineHeight: "1.8", margin: "15px 0 0 0" }}>
              © 2026 Nexus Mart. All rights reserved.
            </Text>
            <Text style={{ fontSize: "12px", color: "#999999", lineHeight: "1.8", margin: 0 }}>
              Gajju Matta, Lahore, Pakistan
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default OrderConfirmationEmail;