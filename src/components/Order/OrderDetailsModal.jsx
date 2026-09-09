import { Flex, Image, Modal, Table, Text } from "@mantine/core";

const OrderDetailsModal = ({ opened, onClose, order }) => {
  if (!order) return null;

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={`Order Details - ${order.orderNumber}`}
      size="lg"
    >
      <Flex direction="column" gap="md">
        <Text>
          Delivery Address:
          <b> {order.deliveryAddress}</b>
        </Text>

        {/* Order Summary */}

        <Table withTableBorder>
          <Table.Tbody>
            <Table.Tr>
              <Table.Td>Subtotal</Table.Td>

              <Table.Td>৳ {order.subtotal}</Table.Td>
            </Table.Tr>

            <Table.Tr>
              <Table.Td>Delivery Fee</Table.Td>

              <Table.Td>৳ {order.deliveryFee}</Table.Td>
            </Table.Tr>

            <Table.Tr>
              <Table.Td>
                <b>Total</b>
              </Table.Td>

              <Table.Td>
                <b>৳ {order.total}</b>
              </Table.Td>
            </Table.Tr>
          </Table.Tbody>
        </Table>

        <Text fw={600}>Ordered Items</Text>

        <Table striped>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Item</Table.Th>

              <Table.Th>Qty</Table.Th>
              <Table.Th>Restaurant</Table.Th>

              <Table.Th>Price</Table.Th>

              <Table.Th>Total</Table.Th>
            </Table.Tr>
          </Table.Thead>

          <Table.Tbody>
            {order.items?.map((item) => (
              console.log("item", item),
              <Table.Tr key={item.id}>
                <Table.Td>
                  <Flex align="center" gap="sm">
                    <Image
                      src={item.menuItem?.imageUrl}
                      w={45}
                      h={45}
                      radius="md"
                    />

                    <Text size="sm">{item.menuItem?.name}</Text>
                  </Flex>
                </Table.Td>

                <Table.Td>{item.quantity}</Table.Td>

                <Table.Td>{item?.restaurant?.name}</Table.Td>

                <Table.Td>৳ {item.priceAtOrder}</Table.Td>

                <Table.Td>
                  ৳ {Number(item.priceAtOrder) * item.quantity}
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Flex>
    </Modal>
  );
};

export default OrderDetailsModal;
